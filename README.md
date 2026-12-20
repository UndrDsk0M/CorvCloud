# Cove Drive mobile guide

Open **index.html** in a browser to preview the page. It includes the artwork, CSS and JavaScript. No build, package installation or server is needed.

## Publish on GitHub Pages

1. Extract Cove-Drive.zip. Upload the extracted files individually, leaving the ZIP on your computer.
2. Sign into [GitHub](https://github.com/new) and create a public repository named **cove-drive-guide**. Leave the option to initialize a README unchecked. A separate repository keeps an existing homepage intact.
3. On the empty repository page, click **uploading an existing file**. For an initialized repository, choose **Add file → Upload files**.
4. Drag **index.html** and **README.md** directly into the upload area. Commit to the main branch. Both files should appear at the top level of the repository.
5. Open the repository’s **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select **main** and **/(root)**, then **Save**.
6. Wait for the Pages deployment to finish. Return to **Settings → Pages** and click **Visit site**. For UndrDsk0M the expected address is https://undrdsk0m.github.io/cove-drive-guide/ if you used that repository name and no custom domain.
7. On your phone, test Android and iPhone navigation and expand a help question. If you see a 404, check the deployment in **Actions**, the selected branch and the lowercase filename **index.html**.

## Update an existing site

For a branch-published site, create a new subfolder called **cove-guide** inside the configured publishing directory and put index.html there. Keep the existing homepage intact. Append /cove-guide/ to the site address. For future revisions replace only the guide file and commit.

## Keep file access separate

This is a public tutorial. Share the current customer portal URL privately. The guide does not collect passwords, upload files or start the PC server. Never publish the Drive folder, owner.xml, databases, logs, passwords or customer data. GitHub Pages has restrictions on commercial hosting.

[Pages publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) · [iPhone downloads](https://support.apple.com/en-us/102440) · [Android downloads](https://support.google.com/chrome/answer/95759?hl=en&co=GENIE.Platform%3DAndroid)
