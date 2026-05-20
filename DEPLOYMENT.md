# Tanzina Tasmin — Academic Portfolio
## Complete Deployment & Customization Guide

---

## 📁 Folder Structure

```
tanzina-portfolio/
├── index.html                    ← Main portfolio page
├── README.md                     ← GitHub profile README (copy to your special username repo)
├── DEPLOYMENT.md                 ← This file
├── assets/
│   ├── css/
│   │   └── style.css            ← All styles (CSS variables, responsive design)
│   ├── js/
│   │   └── main.js              ← Typing animation, dark mode, scroll effects
│   └── images/
│       └── (add your photo)     ← Place your professional photo here
│           e.g. tanzina-photo.jpg
└── Tanzina_Tasmin_CV.pdf         ← Place your CV PDF here (rename to match!)
```

---

## 🖥️ Suggested Repository Names

Choose **one** of the following (ordered by recommendation):

| Repository Name | Use Case |
|----------------|----------|
| `tanzinatasmin.github.io` | ✅ **BEST** — GitHub Pages auto-deploys to https://tanzinatasmin.github.io |
| `academic-portfolio` | Good alternative — deploys to https://tanzinatasmin.github.io/academic-portfolio |
| `elt-researcher-portfolio` | Descriptive, field-specific |
| `tesol-educator-portfolio` | Alternative descriptive name |

**Recommendation**: Use `tanzinatasmin.github.io` (replace `tanzinatasmin` with your actual GitHub username).

---

## 🚀 Step-by-Step: Deploy on GitHub Pages

### Step 1 — Create a GitHub Account
1. Go to https://github.com and sign up (or log in)
2. Choose a username that matches your professional name (e.g., `tanzinatasmin`)

### Step 2 — Create the Repository
1. Click the **"+"** button → **"New repository"**
2. Name it: `YOUR-USERNAME.github.io` (e.g., `tanzinatasmin.github.io`)
3. Set visibility to **Public**
4. Do NOT initialize with README (you already have files)
5. Click **"Create repository"**

### Step 3 — Upload Your Files
**Option A — Via GitHub Website (easiest for beginners):**
1. In your new repository, click **"uploading an existing file"**
2. Drag and drop ALL files and folders from the `tanzina-portfolio/` directory
3. Make sure to maintain the folder structure:
   - `index.html` at the root
   - `assets/css/style.css`
   - `assets/js/main.js`
4. Write a commit message: `Initial portfolio launch 🎓`
5. Click **"Commit changes"**

**Option B — Via Git command line:**
```bash
cd tanzina-portfolio
git init
git add .
git commit -m "Initial portfolio launch"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-USERNAME.github.io.git
git push -u origin main
```

### Step 4 — Enable GitHub Pages
1. Go to your repository → **Settings** tab
2. Scroll down to **"Pages"** in the left sidebar
3. Under **"Source"**, select **"Deploy from a branch"**
4. Under **"Branch"**, select **"main"** and **"/ (root)"**
5. Click **"Save"**

### Step 5 — Your Site is Live! 🎉
- Wait 2–5 minutes for deployment
- Visit: `https://YOUR-USERNAME.github.io`
- GitHub will show a green checkmark when ready

---

## ✏️ Customization Checklist

After deployment, update these items in `index.html`:

### Required Customizations
- [ ] Replace all `[Your Institution Name]` with your actual university
- [ ] Replace `[Your University Name]` in education section with real university names
- [ ] Replace `[Year]` with actual graduation years
- [ ] Replace `tanzina@example.com` with your real email address
- [ ] Replace `#` social media links with your actual LinkedIn, GitHub, ResearchGate URLs
- [ ] Replace `tanzinatasmin` in GitHub stats image URL with your real GitHub username
- [ ] Add your actual CV PDF to `assets/` folder, named `Tanzina_Tasmin_CV.pdf`
- [ ] Update publications with your real papers/research projects

### Optional Enhancements
- [ ] Add your professional photo: save as `assets/images/photo.jpg` and update `index.html`:
  ```html
  <!-- Replace the placeholder div with: -->
  <img src="assets/images/photo.jpg" alt="Tanzina Tasmin" class="hero__avatar-img" />
  ```
  Then add CSS: `.hero__avatar-img { width:100px; height:100px; border-radius:50%; object-fit:cover; }`
- [ ] Update certifications with real credentials
- [ ] Add your actual GitHub repository URLs in the Projects section

---

## 📝 Suggested Professional Bio

Use this for your GitHub profile, LinkedIn summary, or university profile page:

> Tanzina Tasmin is an Assistant Professor of English and TESOL educator with over a decade of experience in English language teaching, teacher training, and curriculum development. Her scholarly interests centre on active learning strategies in EFL classrooms, teacher professional development, Communicative Language Teaching (CLT), and the alignment of language education with SDG-4 quality education goals. She has contributed to national curriculum initiatives, including the Teacher's Guide for the Class IX Wellbeing textbook under the National Textbook Board of Bangladesh. A committed advocate for evidence-based pedagogy, she aspires towards international doctoral research to further advance TESOL scholarship and educational innovation.

---

## 🏷️ Suggested GitHub Headline / Tagline

Choose one for your GitHub profile bio:

1. `Assistant Professor of English · TESOL Researcher · Teacher Trainer · Bangladesh 🇧🇩`
2. `ELT Educator & Applied Linguist | Curriculum Developer | Aspiring PhD Scholar`
3. `Making English classrooms more communicative, active, and meaningful 🎓`
4. `TESOL | CLT | Teacher Training | Curriculum Development | SDG-4`

---

## 🔮 Future Expansion Suggestions

### Phase 1 (Next 3 months)
- [ ] Add a **Blog section** using Jekyll + GitHub Pages for research reflections
- [ ] Create separate **Repository pages** (GitHub README.md) for each project
- [ ] Add a **Contact Form** using Formspree (free, no backend needed):
  ```html
  <form action="https://formspree.io/f/YOUR-FORM-ID" method="POST">
    <input type="email" name="email" placeholder="Your email" />
    <textarea name="message" placeholder="Your message"></textarea>
    <button type="submit">Send</button>
  </form>
  ```

### Phase 2 (3–6 months)
- [ ] Add **Google Scholar** profile and embed citation counts
- [ ] Create an **ORCID iD** and link it to your portfolio
- [ ] Add **ResearchGate** integration
- [ ] Build a dedicated **Resources page** with free downloadable ELT materials

### Phase 3 (Long-term)
- [ ] Migrate to a static site generator (Jekyll, Hugo, or Astro) for blog functionality
- [ ] Add **multilingual support** (English + Bangla)
- [ ] Integrate **Google Analytics** for visitor tracking
- [ ] Apply for a **custom domain** (e.g., tanzinatasmin.com) via Namecheap or Porkbun

---

## 🌐 Additional Recommended Academic Profiles

Create profiles on all of these to maximize your academic online presence:

| Platform | URL | Purpose |
|----------|-----|---------|
| Google Scholar | scholar.google.com | Citations, h-index |
| ResearchGate | researchgate.net | Paper sharing, collaboration |
| ORCID | orcid.org | Unique researcher ID |
| Academia.edu | academia.edu | Paper sharing |
| LinkedIn | linkedin.com | Professional networking |
| Publons | publons.com | Peer review record |

---

## 📞 Support

If you need help with deployment or customization, GitHub has excellent documentation at:
- https://docs.github.com/en/pages
- https://docs.github.com/en/repositories

Good luck with your international academic journey! 🎓✨
