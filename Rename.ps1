# Định nghĩa thư mục đích
$folderPath = "E:\Work\jvl-portal"

# Lấy danh sách tất cả các tệp trong thư mục và các thư mục con
$files = Get-ChildItem -Path $folderPath -File -Recurse

# Lặp qua từng tệp và kiểm tra tên tệp có chứa "dlex" (không phân biệt chữ hoa chữ thường)
foreach ($file in $files) {
    if ($file.Name -match "dlex") {
        # Tạo tên mới bằng cách thay thế "dlex" bằng "JvlPortal"
        $newName = $file.Name -replace "(?i)dlex", "JvlPortal"
        
        # Đổi tên tệp
        Rename-Item -Path $file.FullName -NewName $newName
    }
}

# Lấy danh sách tất cả các thư mục trong thư mục và các thư mục con
$folders = Get-ChildItem -Path $folderPath -Directory -Recurse

# Lặp qua từng thư mục và kiểm tra tên thư mục có chứa "dlex" (không phân biệt chữ hoa chữ thường)
foreach ($folder in $folders) {
    if ($folder.Name -match "dlex") {
        # Tạo tên mới bằng cách thay thế "dlex" bằng "JvlPortal"
        $newName = $folder.Name -replace "(?i)dlex", "JvlPortal"
        
        # Lấy đường dẫn đầy đủ mới
        $newPath = [System.IO.Path]::Combine($folder.Parent.FullName, $newName)
        
        # Đổi tên thư mục
        Rename-Item -Path $folder.FullName -NewName $newPath
    }
}