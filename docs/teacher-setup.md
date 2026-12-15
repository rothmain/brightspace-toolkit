# Setting up the course portal

About 15 minutes. You need to be a teacher (or editor) in the course.

## 1. Put the files in your course

1. **Course Admin → Manage Files.**
2. **New Folder**, name it `portal`, Save. (Any name works; the tools use whatever folder they are in.)
3. Open the folder, **Upload**, and add `course-portal.html` and `portal-setup.html`.

## 2. Run the setup

1. In Manage Files, click `portal-setup.html` and open it in a new window.
2. **Start** checks that you are in a course, that you can edit it, and whether settings already exist.
3. **Logo and name.** Upload your mark (the icon on its own; SVG is best). Type the name for your logo. The setup shows the 260 × 60 logo it will make, plus the colours it found in your mark: click one for your main colour, right click for your accent.
4. **Colours.** Check the readability panel. Green means it meets the accessibility guidelines. It also tells you which foreground (Light or Dark) to pick in the Brightspace theme.
5. **Layout.** Starting panel sizes, which side-panel sections show, panel titles. Students can still change their own view.
6. **Icons.** Pick a style and the icons you want.
7. **Preview.** The real portal on your course with your unsaved settings.
8. **Save and finish → Save to this course.**

## 3. Finish in Brightspace

The last page lists these steps with your exact values, ready to copy:

1. **Theme.** Navigation & Themes → Themes → Create Theme: logo `portal/brand-logo.svg`, your main colour with the suggested foreground, your accent.
2. **Portal link.** Custom Links → New: URL of `course-portal.html`, behaviour **Same window**. (**Same window no navbar** gives the portal the whole screen.)
3. **Navbar.** Copy your course's navbar, add the link, Change Theme to yours, make the copy the Active Navbar.

## Changing things later

Open `portal-setup.html` again, or click **Portal settings** at the bottom of the portal's side panel (teachers only). It opens in edit mode with your saved settings.

If you change your logo, also edit your Brightspace theme: remove the logo and choose `brand-logo.svg` again, because the theme keeps its own copy.

## Sharing a look

**Start → Download these settings** saves a `portal-config.json`. Another teacher uses **Import a settings file** in their own course, then uploads their own mark.

## Undo

Set the Active Navbar back to the original. To remove everything, delete the `portal` folder.
