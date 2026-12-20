// TMNT Portfolio - video works data.
// Used by video.html (the gallery) and video-item.html (the page of one video).
// All texts for the video works are written HERE.
//
// To add a work:
//   1. Upload the .mp4 to assets/video/ (for example video-06.mp4).
//   2. Copy one block, fill it in and put a comma after the closing brace.
//      The first block is video 1, the second is video 2, and so on (up to 9).
//
// Fields: file, title, author, tools, concept, work, credits.
// "credits" is for tutorials, stock footage and other sources. Links in it become clickable.
// Do not use double quotes inside the text. Use single quotes instead.
// A field left as "" shows the text "Text will be added soon." on the page
// (an empty "credits" simply hides the credits part).

var VIDEO_WORKS = [
  {
    file: "assets/video/video-01.mp4",
    title: "Transitions Study",
    author: "Eszhan Kausar: editing, transitions, animation and export",
    tools: "Adobe Premiere Pro: sequencing and trimming clips, Adjustment Layers, effects on adjustment layers, keyframe animation, easing with the Graph Editor, export to MP4 (H.264).",
    concept: "A short video that demonstrates creative transitions between clips.",
    work: "I selected, arranged and trimmed stock clips to fit the pacing of the video. I built the transitions by placing Adjustment Layers over the cuts and applying effects to them. I animated blur, brightness and contrast with keyframes and shaped the motion with Graph Editor curves, so it speeds up and slows down smoothly instead of moving at a constant speed.",
    credits: "Made following the video tutorial by Jakob: https://youtu.be/HNSPPdHAEKY. Video clips from Pixabay: https://pixabay.com."
  },
  {
    file: "assets/video/video-02.mp4",
    title: "Working with Text",
    author: "Eszhan Kausar: colour grading, titles, animation and export",
    tools: "Adobe Premiere Pro: still image in a sequence, Lumetri Color grading, title text with red fill and shadow, animated text reveal, radial wipe transition to black, export to MP4 (H.264).",
    concept: "A short animated title video based on a Teenage Mutant Ninja Turtles illustration.",
    work: "The original image was full-colour, so I colour graded it myself into a dark, desaturated olive monochrome comic look. I created the title 'TMNT' and the subtitle 'PORTFOLIO' in red with a shadow so they stand out against the busy background. I animated how the text appears with transitions and adjusted their timing and settings to fit the pace of the video.",
    credits: "The illustration was found through Google Images and is used for educational purposes only, in a student portfolio."
  },
  {
    file: "assets/video/video-03.mp4",
    title: "Beautiful Moments",
    author: "Eszhan Kausar: filming, editing and colour grading",
    tools: "Adobe Premiere Pro: built-in video effects and colour grading with Lumetri Color (curves and other controls).",
    concept: "A short video of beautiful moments, made from my own footage and colour graded to give it a consistent look.",
    work: "All the shots are my own footage. I edited them in Premiere Pro, applied Premiere's built-in effects to selected clips and colour graded the video with Lumetri Color, including curves, to create the final look.",
    credits: "All footage was filmed by the author."
  },
  {
    file: "assets/video/video-04.mp4",
    title: "Motion Design with Text",
    author: "Eszhan Kausar: text animation and editing",
    tools: "Adobe Premiere Pro: keyframe animation of text and text effects.",
    concept: "A short video in which the text is the main subject and moves on the screen.",
    work: "I made a short video where the text has motion. I created everything myself: I animated the text and its effects with keyframes, following a YouTube tutorial for the technique.",
    credits: "Made following a video tutorial: https://youtu.be/OlCdqQSMwzE."
  },
  {
    file: "assets/video/video-05.mp4",
    title: "Working with Green Screen",
    author: "Eszhan Kausar: keying, compositing and editing",
    tools: "Adobe Premiere Pro: removing a green background (keying) and placing the subject over a new background.",
    concept: "A short video that shows how a green screen background is replaced with a new one.",
    work: "I took green screen footage from Pixabay, removed the green background and added my own background behind the subject, following a video tutorial.",
    credits: "Green screen materials from Pixabay: https://pixabay.com. Made following a video tutorial: https://youtu.be/-UFG_jU3bXA."
  },
  {
    file: "assets/video/video-06.mp4",
    title: "Color Correction 1",
    author: "Eszhan Kausar: colour correction and editing",
    tools: "Adobe Premiere Pro: Lumetri Color (Basic Correction, Creative, Curves, Color Wheels, HSL Secondary, Vignette).",
    concept: "A short video that shows how colour correction changes the look and mood of footage.",
    work: "I colour corrected the clips in Premiere Pro using the Lumetri Color panel. I used all its main tools, including curves and colour wheels, to give the footage a clean and consistent look.",
    credits: "Video clips from Pixabay: https://pixabay.com."
  },
  {
    file: "assets/video/video-07.mp4",
    title: "Color Correction 2",
    author: "Eszhan Kausar: colour correction and editing",
    tools: "Adobe Premiere Pro: Lumetri Color (Basic Correction, Creative, Curves, Color Wheels, HSL Secondary, Vignette).",
    concept: "A second colour correction study that applies the same tools to different footage to create a different look.",
    work: "I colour corrected a different set of clips in Premiere Pro with the Lumetri Color panel, using curves, colour wheels and the other tools, to get a different mood from the first video.",
    credits: "Video clips from Pixabay: https://pixabay.com."
  },
  {
    file: "assets/video/video-08.mp4",
    title: "Little Animation",
    author: "Eszhan Kausar: animation and editing",
    tools: "CapCut: layers, masking, keyframe animation.",
    concept: "A short animation made from a photo, where parts of the picture start to move.",
    work: "I used layers and masks to separate parts of the photo and animated them with keyframes, following a tutorial.",
    credits: "Photo from Pinterest. Made following a tutorial by stevenwommack."
  },
  {
    file: "assets/video/video-09.mp4",
    title: "Photo Recap",
    author: "Eszhan Kausar: editing, animation and sound",
    tools: "CapCut: keyframes, overlays, video effects, adding sound to the video.",
    concept: "A short photo recap video that combines photos, effects and sound.",
    work: "I put the photos together in CapCut, animated them with keyframes, added overlays and video effects, and added sound to the video, following a tutorial.",
    credits: "Made following a tutorial by stevenwommack."
  }
];
