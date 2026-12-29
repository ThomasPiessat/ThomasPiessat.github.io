# Generate Project File

<a href="/downloads/GenerateFiles.bat" download>Download GenerateFiles.bat</a>

Put the file next to your `.uproject` and run it, or drag and drop a `.uproject` onto it.

::: danger CHECK BEFORE RUNNING
Set `UNREAL_VERSION` to your engine version (or `UNREAL_FOLDER` to its full path, for a source build).

The script deletes the `.vs`, `Intermediate` and `DerivedDataCache` folders and the `.sln` files of the project, then generates the project files again. Close Unreal Editor and Visual Studio first.
:::

<<< @/public/downloads/GenerateFiles.bat
