"use client";

import ModerationPanel from "@/components/ModerationPanel";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Session } from "@supabase/supabase-js";
import {
  Ingredient,
  RECIPE_CATEGORIES,
  Recipe,
  getSupabaseClient,
  photoUrl,
} from "@/lib/supabase";

function slugify(s: string): string {
  return String(s || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function resizeAndUploadPhoto(
  file: File,
  slug: string
): Promise<string> {
  const sb = getSupabaseClient();
  const url = URL.createObjectURL(file);

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => {
      URL.revokeObjectURL(url);
      resolve(el);
    };
    el.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("That photo file could not be read."));
    };
    el.src = url;
  });

  let w = img.naturalWidth;
  let h = img.naturalHeight;
  const max = 1200;
  if (w > max) {
    h = Math.round((h * max) / w);
    w = max;
  }

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  canvas.getContext("2d")?.drawImage(img, 0, 0, w, h);

  const type =
    file.type === "image/png"
      ? "image/png"
      : file.type === "image/webp"
      ? "image/webp"
      : "image/jpeg";

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => {
        if (!b) reject(new Error("The photo could not be prepared."));
        else resolve(b);
      },
      type,
      0.85
    );
  });

  const ext = type === "image/png" ? "png" : type === "image/webp" ? "webp" : "jpeg";
  const path = `${slug}.${ext}`;

  const { error } = await sb.storage
    .from("recipe-images")
    .upload(path, blob, { upsert: true, contentType: type });

  if (error) throw error;
  return path;
}

export default function AdminPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [listError, setListError] = useState("");
  const [toast, setToast] = useState("");

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingImagePath, setEditingImagePath] = useState<string>("");

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [categories, setCategories] = useState<string[]>([]);
  const [timeMinutes, setTimeMinutes] = useState("");
  const [servings, setServings] = useState("4");
  const [level, setLevel] = useState("Easy");
  const [kcal, setKcal] = useState("");
  const [featuredOrder, setFeaturedOrder] = useState("0");
  const [altText, setAltText] = useState("");
  const [description, setDescription] = useState("");
  const [intro, setIntro] = useState("");
  const [tip, setTip] = useState("");
  const [ingredients, setIngredients] = useState<Ingredient[]>([
    { amount: "", unit: "", name: "" },
  ]);
  const [steps, setSteps] = useState<string[]>([""]);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState("");
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);

  const [pendingDelete, setPendingDelete] = useState<Recipe | null>(null);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 2800);
  }

  async function loadAdminList() {
    setLoadingList(true);
    setListError("");
    const sb = getSupabaseClient();
    const { data, error } = await sb
      .from("recipes")
      .select("*")
      .order("featured_order", { ascending: true })
      .order("created_at", { ascending: false });

    setLoadingList(false);
    if (error) {
      setListError("Could not load recipes: " + error.message);
      return;
    }
    setRecipes((data || []) as Recipe[]);
  }

  useEffect(() => {
    const sb = getSupabaseClient();
    sb.auth.getSession().then(({ data }) => {
      setSession(data.session);
      if (data.session) loadAdminList();
    });
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError("");
    setLoggingIn(true);
    const sb = getSupabaseClient();
    const { data, error } = await sb.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setLoggingIn(false);
    if (error) {
      setLoginError("Sign-in failed: " + error.message);
      return;
    }
    setPassword("");
    setSession(data.session);
    showToast("Signed in ✓");
    loadAdminList();
  }

  async function handleLogout() {
    const sb = getSupabaseClient();
    await sb.auth.signOut();
    setSession(null);
    setFormOpen(false);
  }

  function openForm(row: Recipe | null) {
    setEditingId(row ? row.id : null);
    setEditingImagePath(row?.image_path || "");
    setName(row ? row.name : "");
    setSlug(row ? row.slug : "");
    setCategories(row ? row.categories || [] : []);
    setTimeMinutes(row ? String(row.time_minutes) : "");
    setServings(row ? String(row.servings) : "4");
    setLevel(row ? row.level : "Easy");
    setKcal(row && row.kcal !== null && row.kcal !== undefined ? String(row.kcal) : "");
    setFeaturedOrder(row ? String(row.featured_order ?? 0) : "0");
    setAltText(row?.alt_text || "");
    setDescription(row?.description || "");
    setIntro(row?.intro || "");
    setTip(row?.tip || "");
    setIngredients(
      row?.ingredients?.length
        ? row.ingredients.map((i) => ({ ...i }))
        : [{ amount: "", unit: "", name: "" }]
    );
    setSteps(row?.steps?.length ? [...row.steps] : [""]);
    setPhotoFile(null);
    setPhotoPreview(row?.image_path ? photoUrl(row.image_path) : "");
    setFormError("");
    setFormOpen(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanSlug = slugify(slug);
    setSlug(cleanSlug);

    const time = parseInt(timeMinutes, 10);
    const serv = parseInt(servings, 10);
    const order = parseInt(featuredOrder, 10);

    if (!cleanName) return setFormError("Please write the recipe name.");
    if (!cleanSlug) return setFormError("Please write the link name (slug).");
    if (!categories.length) return setFormError("Please tick at least one category.");
    if (!(time > 0)) return setFormError("Please write the cooking time in minutes.");
    if (!(serv > 0)) return setFormError("Please write the servings.");

    const cleanIngs = ingredients
      .filter((i) => i.name.trim() !== "")
      .map((i) => {
        const a = String(i.amount ?? "").trim();
        return {
          amount: a === "" ? "" : Number.isNaN(Number(a)) ? a : Number(a),
          unit: i.unit.trim(),
          name: i.name.trim(),
        };
      });

    if (!cleanIngs.length) return setFormError("Please add at least one ingredient.");

    const cleanSteps = steps.map((s) => s.trim()).filter(Boolean);
    if (!cleanSteps.length) return setFormError("Please add at least one step.");

    setFormError("");
    setSaving(true);

    try {
      const sb = getSupabaseClient();
      const imagePath = photoFile
        ? await resizeAndUploadPhoto(photoFile, cleanSlug)
        : editingImagePath || null;

      const rowData = {
        slug: cleanSlug,
        name: cleanName,
        categories,
        time_minutes: time,
        servings: serv,
        level,
        kcal: kcal.trim() === "" ? null : parseInt(kcal, 10),
        alt_text: altText.trim(),
        description: description.trim(),
        intro: intro.trim(),
        tip: tip.trim(),
        ingredients: cleanIngs,
        steps: cleanSteps,
        image_path: imagePath,
        featured_order: Number.isNaN(order) ? 0 : order,
      };

      const { error } = editingId
        ? await sb.from("recipes").update(rowData).eq("id", editingId)
        : await sb.from("recipes").insert(rowData);

      if (error) throw error;

      setSaving(false);
      setFormOpen(false);
      showToast("Recipe saved ✓");
      loadAdminList();
    } catch (err: unknown) {
      setSaving(false);
      const message = err instanceof Error ? err.message : String(err);
      setFormError("Save failed: " + message);
    }
  }

  async function confirmDelete() {
    if (!pendingDelete) return;
    const target = pendingDelete;
    setPendingDelete(null);
    const sb = getSupabaseClient();
    const { error } = await sb.from("recipes").delete().eq("id", target.id);
    if (error) {
      showToast("Delete failed: " + error.message);
      return;
    }
    showToast("Recipe deleted ✓");
    loadAdminList();
  }

  return (
    <main className="pageview">
      <div className="wrap">
        <Link className="backlink" href="/">
          ← Back to recipes
        </Link>
        <h1>Tasty Plate Admin</h1>
        <p className="updated">
          Add, edit and delete recipes here. Changes save straight to Supabase
          and automatically update the public site and sitemap.
        </p>

        {!session ? (
          <form className="contact-form" onSubmit={handleLogin} noValidate>
            <p style={{ margin: "0 0 14px", color: "var(--ink-soft)" }}>
              Sign in with the admin email and password to manage recipes.
            </p>
            <label>
              Email
              <input
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </label>
            <label>
              Password
              <input
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your password"
              />
            </label>
            {loginError && <p className="field-error">{loginError}</p>}
            <button className="btn" type="submit" disabled={loggingIn}>
              {loggingIn ? "Signing in…" : "Sign in"}
            </button>
          </form>
        ) : (
          <div>
            <div className="admin-bar">
              <span className="admin-who">
                Signed in as {session.user.email || "admin"}
              </span>
              <span className="admin-bar-btns">
                <button
                  className="btn"
                  type="button"
                  onClick={() => openForm(null)}
                >
                  + Add new recipe
                </button>
                <button
                  className="btn ghost"
                  type="button"
                  onClick={handleLogout}
                >
                  Sign out
                </button>
              </span>
            </div>

            {loadingList ? (
              <p style={{ color: "var(--ink-soft)" }}>Loading recipes…</p>
            ) : listError ? (
              <p className="field-error">{listError}</p>
            ) : recipes.length === 0 ? (
              <p style={{ color: "var(--ink-soft)" }}>
                No recipes yet. Add the first one.
              </p>
            ) : (
              <div className="admin-list">
                {recipes.map((row) => (
                  <div key={row.id} className="admin-row">
                    <img src={photoUrl(row.image_path)} alt="" />
                    <div className="ar-info">
                      <b>{row.name}</b>
                      <span>
                        {row.time_minutes} min ·{" "}
                        {(row.categories || []).join(" · ")} · order{" "}
                        {row.featured_order}
                      </span>
                    </div>
                    <div className="ar-btns">
                      <Link
                        href={`/recipe/${row.slug}`}
                        className="btn small ghost"
                      >
                        View
                      </Link>
                      <button
                        type="button"
                        className="btn small ghost"
                        onClick={() => openForm(row)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn small danger"
                        onClick={() => setPendingDelete(row)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {formOpen && (
              <form
                className="contact-form admin-form"
                onSubmit={handleSave}
                noValidate
              >
                <h2 style={{ fontSize: "1.5rem", marginBottom: 14 }}>
                  {editingId ? "Edit recipe" : "Add new recipe"}
                </h2>
                <label>
                  Recipe name
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      const val = e.target.value;
                      setName(val);
                      if (editingId === null) setSlug(slugify(val));
                    }}
                    placeholder="e.g. Garlic Butter Shrimp"
                  />
                </label>
                <label>
                  Link name (slug) — used in /recipe/slug
                  <input
                    type="text"
                    required
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    placeholder="garlic-butter-shrimp"
                  />
                </label>
                <fieldset className="af-cats">
                  <legend>Categories</legend>
                  <div>
                    {RECIPE_CATEGORIES.map((cat) => (
                      <label key={cat}>
                        <input
                          type="checkbox"
                          checked={categories.includes(cat)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setCategories([...categories, cat]);
                            } else {
                              setCategories(categories.filter((c) => c !== cat));
                            }
                          }}
                        />{" "}
                        {cat}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div className="af-grid">
                  <label>
                    Cooking time (minutes)
                    <input
                      type="number"
                      min={1}
                      required
                      value={timeMinutes}
                      onChange={(e) => setTimeMinutes(e.target.value)}
                    />
                  </label>
                  <label>
                    Servings
                    <input
                      type="number"
                      min={1}
                      required
                      value={servings}
                      onChange={(e) => setServings(e.target.value)}
                    />
                  </label>
                  <label>
                    Level
                    <select
                      value={level}
                      onChange={(e) => setLevel(e.target.value)}
                    >
                      <option>Easy</option>
                      <option>Medium</option>
                      <option>Hard</option>
                    </select>
                  </label>
                  <label>
                    Calories (kcal, about)
                    <input
                      type="number"
                      min={0}
                      value={kcal}
                      onChange={(e) => setKcal(e.target.value)}
                    />
                  </label>
                  <label>
                    Order (0 = first row)
                    <input
                      type="number"
                      min={0}
                      value={featuredOrder}
                      onChange={(e) => setFeaturedOrder(e.target.value)}
                    />
                  </label>
                </div>

                <label>
                  Photo
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const f = e.target.files?.[0] || null;
                      setPhotoFile(f);
                      if (f) setPhotoPreview(URL.createObjectURL(f));
                    }}
                  />
                </label>
                {photoPreview && (
                  <div className="af-photo-preview">
                    <img src={photoPreview} alt="Recipe photo preview" />
                  </div>
                )}

                <label>
                  Photo description (alt text)
                  <input
                    type="text"
                    value={altText}
                    onChange={(e) => setAltText(e.target.value)}
                    placeholder="e.g. A bowl of garlic butter shrimp with parsley on top"
                  />
                </label>
                <label>
                  Short description (shown on the card)
                  <textarea
                    rows={2}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </label>
                <label>
                  Intro (shown at the top of the open recipe)
                  <textarea
                    rows={3}
                    value={intro}
                    onChange={(e) => setIntro(e.target.value)}
                  />
                </label>
                <label>
                  Cook&apos;s tip
                  <textarea
                    rows={2}
                    value={tip}
                    onChange={(e) => setTip(e.target.value)}
                  />
                </label>

                <h3 style={{ fontSize: "1.2rem", margin: "18px 0 8px" }}>
                  Ingredients
                </h3>
                {ingredients.map((ing, idx) => (
                  <div key={idx} className="af-row">
                    <input
                      type="text"
                      className="af-amt"
                      placeholder="500"
                      aria-label="Amount"
                      value={ing.amount}
                      onChange={(e) => {
                        const next = [...ingredients];
                        next[idx] = { ...next[idx], amount: e.target.value };
                        setIngredients(next);
                      }}
                    />
                    <input
                      type="text"
                      className="af-unit"
                      placeholder="g"
                      aria-label="Unit"
                      value={ing.unit}
                      onChange={(e) => {
                        const next = [...ingredients];
                        next[idx] = { ...next[idx], unit: e.target.value };
                        setIngredients(next);
                      }}
                    />
                    <input
                      type="text"
                      className="af-name"
                      placeholder="Ingredient name"
                      aria-label="Ingredient name"
                      value={ing.name}
                      onChange={(e) => {
                        const next = [...ingredients];
                        next[idx] = { ...next[idx], name: e.target.value };
                        setIngredients(next);
                      }}
                    />
                    <button
                      type="button"
                      className="af-del"
                      aria-label="Remove ingredient"
                      onClick={() =>
                        setIngredients(ingredients.filter((_, i) => i !== idx))
                      }
                    >
                      ✕
                    </button>
                  </div>
                ))}
                <button
                  className="btn ghost"
                  type="button"
                  onClick={() =>
                    setIngredients([
                      ...ingredients,
                      { amount: "", unit: "", name: "" },
                    ])
                  }
                >
                  + Add ingredient
                </button>

                <h3 style={{ fontSize: "1.2rem", margin: "18px 0 8px" }}>
                  Steps
                </h3>
                {steps.map((step, idx) => (
                  <div key={idx} className="af-row">
                    <textarea
                      rows={2}
                      placeholder="Write this step…"
                      aria-label="Step"
                      value={step}
                      onChange={(e) => {
                        const next = [...steps];
                        next[idx] = e.target.value;
                        setSteps(next);
                      }}
                    />
                    <button
                      type="button"
                      className="af-del"
                      aria-label="Remove step"
                      onClick={() => setSteps(steps.filter((_, i) => i !== idx))}
                    >
                      ✕
                    </button>
                  </div>
                ))}
                <button
                  className="btn ghost"
                  type="button"
                  onClick={() => setSteps([...steps, ""])}
                >
                  + Add step
                </button>

                {formError && <p className="field-error">{formError}</p>}

                <div className="admin-form-actions">
                  <button className="btn" type="submit" disabled={saving}>
                    {saving ? "Saving…" : "Save recipe"}
                  </button>
                  <button
                    className="btn ghost"
                    type="button"
                    onClick={() => setFormOpen(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
            <ModerationPanel site="tasty-plate" />
          </div>
        )}
      </div>

      {pendingDelete && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPendingDelete(null);
          }}
        >
          <div className="modal">
            <h2>Delete recipe?</h2>
            <p>
              “{pendingDelete.name}” will be removed from the website. This
              cannot be undone.
            </p>
            <div className="modal-actions">
              <button
                className="btn ghost"
                type="button"
                onClick={() => setPendingDelete(null)}
              >
                Cancel
              </button>
              <button
                className="btn danger"
                type="button"
                onClick={confirmDelete}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </main>
  );
}
