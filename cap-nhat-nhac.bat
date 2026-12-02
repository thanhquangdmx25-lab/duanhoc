@echo off
chcp 65001 >nul
setlocal enabledelayedexpansion
> music\playlist.json echo [
set "first=1"
for %%f in (music\*.mp3 music\*.ogg music\*.wav music\*.m4a music\*.aac music\*.flac music\*.opus) do (
    if "!first!"=="1" (
        >> music\playlist.json echo   "%%~nxf"
        set "first=0"
    ) else (
        >> music\playlist.json echo   ,"%%~nxf"
    )
)
>> music\playlist.json echo ]
echo Da quet xong danh sach nhac vao music\playlist.json!
pause
