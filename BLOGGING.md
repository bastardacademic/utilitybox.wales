# How to write and publish a blog post

The blog is at <https://utilitybox.wales/blog/>.
Each post is one Markdown file in `src/content/blog/`.

When a post file gets to the `main` branch, these steps occur automatically:

1. GitHub builds the site.
2. IONOS Deploy Now puts the new site online.
3. The post shows on `/blog/`, in the RSS feed (`/blog/rss.xml`) and in the sitemap.
4. The IndexNow workflow tells Bing and other search engines about the new post.

## 1. Make the post file

The file name gives the address of the post.

| File name | Address |
| --- | --- |
| `src/content/blog/my-new-post.md` | `https://utilitybox.wales/blog/my-new-post/` |

Use only lowercase letters, numbers and hyphens in the file name.

Start the file with these lines (the "front matter"):

```markdown
---
title: "My new post"
date: 2027-01-15
description: "One or two sentences for search results. Use 120 to 160 characters."
---

Write the post here, in Markdown.
```

| Field | Necessary | What it does |
| --- | --- | --- |
| `title` | Yes | The title of the post. Put it in quotation marks. |
| `date` | Yes | The date of first publication, as `YYYY-MM-DD`. Posts show newest first. |
| `description` | Yes | The text that search engines show. Use 120 to 160 characters. |
| `draft` | No | `draft: true` keeps the post off the live site. |
| `updated` | No | The date of the last real change, as `YYYY-MM-DD`. |

## 2. Put the file on the site

Use one of these three procedures.

### Procedure A: GitHub in a web browser (also on a phone)

1. Open the repository on GitHub.
2. Open the folder `src/content/blog/`.
3. Select **Add file**, then **Create new file**.
4. Type the file name, for example `my-new-post.md`.
5. Paste the post, with the front matter at the top.
6. Select **Commit changes**.
7. Select **Commit directly to the main branch**, then select **Commit changes** again.

The post is online after approximately 2 to 5 minutes.

To change a post that is online, open its file on GitHub and select the pencil icon. Then do steps 6 and 7.

### Procedure B: write in Standard Notes, then use GitHub

1. Write the post in Standard Notes, in Markdown.
2. Copy the full text of the note.
3. Do Procedure A. At step 5, add the front matter at the top, then paste the text.

### Procedure C: on your computer, with a preview

Use this procedure to see the post before it goes online. Drafts show only in this preview.

1. Clone the repository and open its folder.
2. Run `npm install` (only the first time).
3. Run `npm run dev`.
4. Open <http://localhost:4321/blog/> in a browser. The preview changes each time that you save the file.
5. When the post is correct, commit the file and push it to `main`.

## 3. Drafts

To write a post over some days, add `draft: true` to its front matter.
A draft does not show on the live site, in the RSS feed or in the sitemap.

To publish a draft:

1. Write the `description`.
2. Set the `date`.
3. Remove the line `draft: true`.
4. Commit the change to `main`.

## 4. Markdown that you can use

| You type | You get |
| --- | --- |
| `## Heading` | A section heading. Do not use `#`, because the post title is the main heading. |
| `**bold**` and `*italic*` | **bold** and *italic* |
| `[link text](https://example.com)` | A link |
| `- item` | A bulleted list |
| `1. item` | A numbered list |
| `> text` | A quotation |
| `` `code` `` | Code in a sentence |
| Three backticks on the line before and after | A block of code |

## 5. Cautions

- **Do not remove the `description`.** If the `title`, `date` or `description` is missing, the build fails and the site does not change. The error shows on the **Actions** tab on GitHub.
- **Do not change the file name of a post that is online.** A new file name gives a new address, and links to the old address stop working.
- **Use `updated` only for a real change** to the content. Do not use it for a correction to spelling.

## 6. If a search engine does not get a post

The IndexNow workflow sends only pages that changed since the last deploy. To send pages again:

1. On GitHub, open the **Actions** tab.
2. Select **IndexNow**, then **Run workflow**.
3. In the `urls` box, type the full addresses, with a space between each address.
4. Select **Run workflow**.
