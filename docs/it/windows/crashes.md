---
prev:
  text: 'Windows'
  link: './windows'
---
# Blue Screen of Death (BSOD)

## Run System Integrity Checks
Open **Command Prompt** as **Administrator**, then run:
```sh
sfc /scannow
```

## Restart to UEFI/BIOS Firmware
Save your work, open **Command Prompt** or **Terminal** as **Administrator**, then run:
```sh
shutdown /r /fw /t 0
```
The computer will restart directly into the UEFI/BIOS firmware settings.

## Memory Check
Run a memory diagnostic: (Can take a while)

Type **mdsched.exe** in Start menu → choose Restart now and check for problems.