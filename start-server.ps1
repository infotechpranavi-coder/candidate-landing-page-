$env:Path = "C:\Program Files\nodejs;" + $env:Path
Set-Location "C:\Users\DELL\Desktop\candidate"
& "C:\Program Files\nodejs\npm.cmd" run start -- --hostname 127.0.0.1 --port 3000
