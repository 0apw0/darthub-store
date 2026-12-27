#!/bin/sh
# Krótkie pętle bez dźwięku z gotowych filmów (galerie produktów i góra strony głównej na telefonie).
# Użycie: tools/petle-filmowe.sh <film-pion 1080x1920> ; pozostałe źródła są w public/video.
# Po podmianie filmów źródłowych uruchom ponownie, żeby pętle pokazywały to samo co filmy.
set -e
PION="${1:-public/video/film-pion.mp4}"
V=public/video
ENC="-an -c:v libx264 -profile:v high -pix_fmt yuv420p -preset slow -movflags +faststart -r 25"
# 4:5: ring się zapala (pokaz-hero), potem film pionowy bez końcowej planszy. Kadr omija puste pasy na górze i dole.
ffmpeg -v error -y -i $V/pokaz-hero.mp4 -i "$PION" -filter_complex "
[0:v]trim=0.3:1.8,setpts=PTS-STARTPTS,crop=576:720:352:0,scale=720:900:flags=lanczos,fps=25,setsar=1[a];
[1:v]trim=0:15.36,setpts=PTS-STARTPTS,crop=1080:1350:0:240,scale=720:900,fps=25,setsar=1[b];
[1:v]trim=15.36:17.92,setpts=PTS-STARTPTS,crop=1080:1350:0:180,scale=720:900,fps=25,setsar=1[c];
[1:v]trim=17.96:21.4,setpts=PTS-STARTPTS,crop=1080:1350:0:240,scale=720:900,fps=25,setsar=1[d];
[a][b][c][d]concat=n=4:v=1[o]" -map "[o]" $ENC -crf 27 $V/petla-film.mp4
ffmpeg -v error -y -ss 1.4 -i $V/petla-film.mp4 -frames:v 1 -q:v 4 $V/petla-film.jpg
# 1:1: składanie ringu w przyspieszeniu, bez paska z podpisami i bez konsoli: segmenty, obręcz, stacje z kamerami, gotowy ring.
ffmpeg -v error -y -i $V/montaz-ringu.mp4 -filter_complex "
[0:v]trim=13:20.4,setpts=(PTS-STARTPTS)/4,crop=960:960:480:0,scale=720:720,fps=25,setsar=1[a];
[0:v]trim=21:36,setpts=(PTS-STARTPTS)/4.5,crop=960:960:480:0,scale=720:720,fps=25,setsar=1[b];
[0:v]trim=43.2:66.5,setpts=(PTS-STARTPTS)/6,crop=960:960:480:0,scale=720:720,fps=25,setsar=1[c];
[0:v]trim=141:148.2,setpts=(PTS-STARTPTS)/2.5,crop=960:960:792:0,scale=720:720,fps=25,setsar=1[d];
[a][b][c][d]concat=n=4:v=1[o]" -map "[o]" $ENC -crf 26 $V/petla-montaz.mp4
ffmpeg -v error -y -sseof -0.1 -i $V/petla-montaz.mp4 -frames:v 1 -q:v 4 $V/petla-montaz.jpg
