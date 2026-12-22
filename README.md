# Nala's World

A static HTML/CSS/JavaScript adoption website. No paid services or dependencies.

## Publish to GitHub Pages

1. Extract the downloaded ZIP file.
2. Open your public GitHub repository jlarosa27.github.io.
3. Choose **Add file > Upload files**. Drag the CONTENTS of the extracted folder (not the ZIP file) into the upload area. Include index.html, style.css, script.js, and the images, posters, and videos folders. If the folder picker cannot upload directories, use GitHub Desktop to copy and commit them instead.
4. Commit to the main branch.
5. Open **Settings > Pages**, choose **Deploy from a branch**, select **main** and **/ (root)**, then save. Wait for deployment.
6. Navigate to https://jlarosa27.github.io/ after deployment succeeds.

## Contact details

The adoption navigation leads to the adoption information section. The primary action links to Nala’s Adopt-a-Pet listing; a secondary action opens an email to her foster family at jlarosa27@gmail.com. Both destinations are defined in index.html.

## Maintain the website

- index.html: Text, navigation and media references.
- style.css: Approved visual design and responsive layout.
- script.js: Gallery lightbox and video playback behavior.
- images/: 20 web-optimized photographs and the digitally cleaned-up graduation certificate.
- posters/: Six thumbnail images derived from the original clips.
- videos/: Six MP4 clips, optimized for direct web playback. All are below 25 MiB.
- .nojekyll: Serves the static HTML without Jekyll processing.

To add photographs, place them in images and add a gallery image/button to index.html. To add future videos, put an MP4 under videos and add the appropriate video element. YouTube embedding can also be added later. The recall and bedtime clips have been omitted as requested.

The site uses the planned GitHub Pages URL for its social sharing image; change the og:image URL if your actual published URL differs.
