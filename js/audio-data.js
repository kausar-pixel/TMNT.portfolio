// TMNT Portfolio - audio works data.
// This file is used by audio.html (the list) and audio-track.html (the track page).
// All texts for the audio works are written HERE. No other file needs changing.
//
// To add a work:
//   1. Upload the .mp3 to assets/audio/ (for example audio-01.mp3).
//   2. Copy the block below, remove the // at the start of each line, fill it in.
//   3. Put a comma after the closing brace and keep the works in order:
//      the first block is track 1, the second is track 2, and so on (up to 9).
//
// Do not use double quotes inside the text. Use single quotes instead.
//
// {
//   file: "assets/audio/audio-01.mp3",
//   title: "Title of the work",
//   author: "Student name and responsibilities",
//   tools: "Software and main techniques used",
//   concept: "What the work communicates or demonstrates.",
//   work: "What exactly was created, edited or improved."
// },

var AUDIO_TRACKS = [
   {
    file: "assets/audio/audio-01.mp3",
    title: "Smooth Fade In & Fade Out",
    author: "Eszhan Kausar",
    tools: "Trim Audio, Fade In, Fade Out",
    concept: "Smooth beginning and ending of an audio track.",
    work: "Trimmed the audio and applied a gradual volume increase at the beginning and a gradual volume decrease at the end."
  },
  {
    file: "assets/audio/audio-02.mp3",
    title: "Gorillaz Music Remix",
    author: "Eszhan Kausar",
    tools: "Import Audio, Multiple Tracks, Audio Arrangement, Volume Adjustment",
    concept: "Combining two music tracks into one remix.",
    work: "Imported two audio tracks into Audacity, arranged them on separate tracks and combined different parts of both songs to create a simple music remix."
  },
  {
    file: "assets/audio/audio-03.mp3",
    title: "Rain & Thunder Sound Mix",
    author: "Eszhan Kausar",
    tools: "Import Audio, Amplify, Fade In, Fade Out, Reverb, Mix and Render",
    concept: "Creating a natural thunderstorm atmosphere by combining rain and thunder sounds.",
    work: "Imported and combined rain and thunder audio tracks, adjusted their volume levels and applied audio effects to create a smooth and atmospheric sound mix."
  },
{
 
 file: "assets/audio/audio-04.mp3",
 title: "Ow my 1st melody :(",
 author: "Rakhmetova Milana: audio editing, creating melody by sound samples",
 tools: "BandLab: different samples, effects, cutting, trimming, loops",
 concept: "The melody demonstrates different instruments and sounds, drums, piano, bass, the sound fades out as instruments are removed one by one",
 work: "The sound samples of different instruments were added separately to create melody by cutting, editing and adding effects"
 },
 {
 file: "assets/audio/audio-05.mp3",
 title: "Supah silly meow :p",
 author: "Rakhmetova Milana: audio editing, creating melody by sound samples",
 tools: "BandLab, audacity: used different samples, effects on them, cutting, trimming, loops, virtual instruments",
 concept: "The silly abstract melody with even sillier cat motives",
 work: "Made some sounds by virtual musical instruments and used sound samples separately to create melody by cutting, editing and adding effects"
 },
  {
 file: "assets/audio/audio-06.mp3",
 title: "Here Comes The Sun - The Beatles (low quality effect)",
 author: "Rakhmetova Milana: audio editing, effects",
 tools: "BandLab, audacity: sound effects, echo",
 concept: "The Beatles song but in the low quality, lo-fi phone call sound effects ",
 work: "Applied some effects to the audio"
 }
];
