# Tasty Plate

Easy western recipes with step-by-step guides, photos and cooking times.

**Live site:** https://tasty-plate-bice.vercel.app/

**Pinterest:** https://www.pinterest.com/mahfuzahmedrokon/

## What's inside

- 24 recipes — special, trending, Gen Z-favourite and super-fast dishes, mostly western (22 live on the site; 2 new ones — Hot Honey Cottage Cheese Sweet Potato Bowl and Marry Me Chicken Pasta — appear once seeded in Supabase, see `tasty-plate-new-recipes.sql`)
- Search and filters, servings adjuster, deep links to every recipe
- Fully responsive — made for phones first
- Google AdSense ready

## How it works

Recipes live in Supabase, photos in Supabase Storage. The site loads them live, so new recipes can be added from the admin panel without rebuilding the site.

- Admin panel: https://tasty-plate-bice.vercel.app/admin.html
- Recipes: Supabase `recipes` table
- Photos: Supabase `recipe-images` bucket
