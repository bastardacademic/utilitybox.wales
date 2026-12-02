/**
 * Reference data for the PowerShell cheatsheet. Works in Windows PowerShell 5.1 and PowerShell 7
 * unless an entry says otherwise. Entries marked Windows only need Windows.
 */
import type { CheatSheetEntry } from './cheatsheet';

export const POWERSHELL_CHEATSHEET: CheatSheetEntry[] = [
  { term: 'Get-Help', category: 'Finding your way', description: 'Show help for a command. -Examples shows only the examples. Run Update-Help once to download the full help.', example: 'Get-Help Get-ChildItem -Examples' },
  { term: 'Get-Command', category: 'Finding your way', description: 'Find commands by name or by noun. Wildcards work.', example: 'Get-Command *service*\nGet-Command -Noun Item' },
  { term: 'Get-Member', category: 'Finding your way', description: 'Show the properties and methods of the objects in the pipeline. The key to knowing what you can select or filter on.', example: 'Get-Process | Get-Member' },
  { term: 'Get-Alias', category: 'Finding your way', description: 'List aliases, such as ls, dir and gci for Get-ChildItem. Use the full names in scripts.', example: 'Get-Alias -Definition Get-ChildItem' },
  { term: '$PSVersionTable', category: 'Finding your way', description: 'Show the PowerShell version. 5.1 is Windows PowerShell; 7.x is the cross-platform PowerShell.', example: '$PSVersionTable.PSVersion' },

  { term: 'Variables', category: 'Variables and types', description: 'Variables start with $. Any type can be stored.', example: "$name = 'Ada'\n$count = 3\n$today = Get-Date" },
  { term: "Strings: ' vs \"", category: 'Variables and types', description: 'Double quotes expand variables and $( ) expressions; single quotes are literal.', example: "\"Hello $name\"          # Hello Ada\n'Hello $name'          # Hello $name\n\"Files: $($files.Count)\"" },
  { term: 'Arrays', category: 'Variables and types', description: '@() makes an array. Index from 0; -1 is the last item.', example: "$servers = @('web1', 'web2', 'db1')\n$servers[0]\n$servers[-1]\n$servers.Count" },
  { term: 'Hashtables', category: 'Variables and types', description: '@{} makes key-value pairs.', example: "$user = @{ Name = 'Ada'; Role = 'Admin' }\n$user.Name\n$user['Role']" },
  { term: '[PSCustomObject]', category: 'Variables and types', description: 'Build an object with named properties, ready to export or format.', example: "[PSCustomObject]@{ Server = 'web1'; Up = $true }" },
  { term: 'Here-strings', category: 'Variables and types', description: 'Multi-line strings. The closing "@ must start its own line.', example: "$text = @\"\nLine one\nLine two\n\"@" },
  { term: 'Type casts', category: 'Variables and types', description: 'Convert a value by putting a type in square brackets.', example: "[int]'42'\n[datetime]'2026-12-02'" },

  { term: 'Comparison operators', category: 'Operators', description: 'PowerShell uses -eq, -ne, -gt, -ge, -lt and -le, not == or >. Comparisons ignore case unless you use -ceq and so on.', example: "if ($count -gt 5) { 'big' }\n'ABC' -eq 'abc'   # True" },
  { term: '-like / -match', category: 'Operators', description: '-like uses wildcards (* and ?); -match uses a regular expression and fills $Matches.', example: "'report.csv' -like '*.csv'          # True\n'Error 404' -match '\\d+'; $Matches[0]   # 404" },
  { term: '-contains / -in', category: 'Operators', description: 'Test whether a collection holds a value.', example: "$servers -contains 'web1'\n'web1' -in $servers" },
  { term: '-and / -or / -not', category: 'Operators', description: 'Combine conditions. ! is short for -not.', example: "if ($a -gt 0 -and -not $done) { ... }" },
  { term: '-replace / -split / -join', category: 'Operators', description: 'Text operators. -replace and -split take regular expressions.', example: "'a-b-c' -replace '-', '/'   # a/b/c\n'a,b,c' -split ','\n@('a','b') -join ';'" },

  { term: 'Where-Object', category: 'Pipeline', description: 'Keep only the objects that match a condition. $_ is the current object. Alias: where, ?.', example: "Get-Service | Where-Object Status -eq 'Running'\nGet-Process | Where-Object { $_.CPU -gt 100 }" },
  { term: 'Select-Object', category: 'Pipeline', description: 'Choose properties, or the first or last few objects.', example: 'Get-Process | Select-Object Name, Id, CPU -First 5' },
  { term: 'Sort-Object', category: 'Pipeline', description: 'Sort by one or more properties.', example: 'Get-Process | Sort-Object CPU -Descending' },
  { term: 'ForEach-Object', category: 'Pipeline', description: 'Run a script block for each object. Alias: foreach, %.', example: "Get-ChildItem *.log | ForEach-Object { $_.Name.ToUpper() }" },
  { term: 'Group-Object', category: 'Pipeline', description: 'Group objects by a property and count each group.', example: 'Get-Service | Group-Object Status' },
  { term: 'Measure-Object', category: 'Pipeline', description: 'Count, total, average, minimum and maximum.', example: 'Get-ChildItem -File | Measure-Object Length -Sum -Average' },
  { term: 'Calculated properties', category: 'Pipeline', description: 'Add a new property while selecting, with a name and an expression.', example: "Get-ChildItem | Select-Object Name, @{ Name = 'SizeMB'; Expression = { [math]::Round($_.Length / 1MB, 2) } }" },
  { term: 'Format-Table / Format-List', category: 'Pipeline', description: 'Control how results show on screen. Use them last: their output is for display only, not for further processing.', example: 'Get-Service | Format-Table Name, Status -AutoSize' },

  { term: 'Get-ChildItem', category: 'Files and folders', description: 'List files and folders. -Recurse goes into sub-folders; -Filter is faster than Where-Object for names.', example: 'Get-ChildItem C:\\Logs -Recurse -Filter *.log' },
  { term: 'Get-Content', category: 'Files and folders', description: 'Read a file line by line. -Tail reads the end; -Wait keeps watching, like tail -f.', example: 'Get-Content .\\app.log -Tail 20 -Wait' },
  { term: 'Set-Content / Add-Content', category: 'Files and folders', description: 'Write a file (replacing it) or add to the end of it.', example: "Set-Content .\\notes.txt 'First line'\nAdd-Content .\\notes.txt 'Another line'" },
  { term: 'Out-File', category: 'Files and folders', description: 'Send pipeline output to a file. The default encoding differs: UTF-16 in Windows PowerShell 5.1, UTF-8 in PowerShell 7.', example: 'Get-Process | Out-File .\\processes.txt -Encoding utf8' },
  { term: 'New-Item', category: 'Files and folders', description: 'Create a file or folder.', example: 'New-Item -ItemType Directory -Path .\\Reports\nNew-Item -ItemType File -Path .\\Reports\\today.txt' },
  { term: 'Copy-Item / Move-Item', category: 'Files and folders', description: 'Copy or move files and folders. -Recurse copies folder contents.', example: 'Copy-Item .\\Reports D:\\Backup -Recurse\nMove-Item .\\old.txt .\\Archive\\' },
  { term: 'Remove-Item', category: 'Files and folders', description: 'Delete files or folders. Try -WhatIf first to see what would go.', example: 'Remove-Item .\\Temp\\* -Recurse -WhatIf' },
  { term: 'Test-Path / Join-Path', category: 'Files and folders', description: 'Check that a path exists, and build paths without worrying about separators.', example: "$path = Join-Path $env:TEMP 'report.csv'\nif (Test-Path $path) { 'Found' }" },
  { term: 'Export-Csv / Import-Csv', category: 'Files and folders', description: 'Save objects to CSV and read them back as objects. In 5.1, add -NoTypeInformation to skip the type header line.', example: 'Get-Service | Export-Csv .\\services.csv -NoTypeInformation\n$rows = Import-Csv .\\services.csv' },
  { term: 'ConvertTo-Json / ConvertFrom-Json', category: 'Files and folders', description: 'Convert objects to JSON and back. Raise -Depth for nested objects; the default is 2.', example: "$config = Get-Content .\\config.json -Raw | ConvertFrom-Json\n$config | ConvertTo-Json -Depth 5" },

  { term: 'Get-Process / Stop-Process', category: 'Processes and services', description: 'List running processes, or stop one by name or Id.', example: 'Get-Process chrome\nStop-Process -Name notepad' },
  { term: 'Get-Service', category: 'Processes and services', description: 'List services and their status. Windows only.', example: "Get-Service -Name 'spooler'" },
  { term: 'Start / Stop / Restart-Service', category: 'Processes and services', description: 'Control a service. Usually needs an elevated (administrator) session. Windows only.', example: 'Restart-Service -Name spooler' },
  { term: 'Get-WinEvent', category: 'Processes and services', description: 'Read Windows event logs. -FilterHashtable is much faster than filtering afterwards. Windows only.', example: "Get-WinEvent -FilterHashtable @{ LogName = 'System'; Level = 2 } -MaxEvents 20" },
  { term: 'Get-CimInstance', category: 'Processes and services', description: 'Query system information through CIM/WMI, such as the OS, disks or installed hardware. Windows only.', example: 'Get-CimInstance Win32_OperatingSystem | Select-Object Caption, LastBootUpTime' },
  { term: 'Get-LocalUser', category: 'Processes and services', description: 'List local user accounts. Windows only.', example: 'Get-LocalUser | Where-Object Enabled' },

  { term: 'Test-Connection', category: 'Networking', description: 'Ping a host. -Count sets the number of pings.', example: 'Test-Connection 8.8.8.8 -Count 2' },
  { term: 'Test-NetConnection', category: 'Networking', description: 'Test whether a TCP port is open on a host. Windows only.', example: 'Test-NetConnection example.com -Port 443' },
  { term: 'Resolve-DnsName', category: 'Networking', description: 'Look up DNS records. Windows only.', example: 'Resolve-DnsName example.com -Type MX' },
  { term: 'Get-NetIPAddress', category: 'Networking', description: 'Show the IP addresses on each network adapter. Windows only.', example: 'Get-NetIPAddress -AddressFamily IPv4' },
  { term: 'Invoke-RestMethod', category: 'Networking', description: 'Call a web API. JSON responses come back as objects.', example: "$repo = Invoke-RestMethod 'https://api.github.com/repos/PowerShell/PowerShell'\n$repo.stargazers_count" },
  { term: 'Invoke-WebRequest', category: 'Networking', description: 'Download a page or file, with the status code and headers.', example: 'Invoke-WebRequest https://example.com/file.zip -OutFile .\\file.zip' },

  { term: 'if / elseif / else', category: 'Scripting', description: 'Run code when a condition is true.', example: "if ($free -lt 10GB) { 'Low' } elseif ($free -lt 50GB) { 'OK' } else { 'Plenty' }" },
  { term: 'foreach', category: 'Scripting', description: 'Loop over a collection. Faster than ForEach-Object for data already in a variable.', example: "foreach ($server in $servers) {\n    Test-Connection $server -Count 1\n}" },
  { term: 'switch', category: 'Scripting', description: 'Compare one value against several cases. -Wildcard and -Regex change how cases match.', example: "switch ($status) {\n    'Running' { 'OK' }\n    'Stopped' { 'Start it' }\n    default   { 'Unknown' }\n}" },
  { term: 'function and param()', category: 'Scripting', description: 'Define a function with named, typed parameters. [Parameter(Mandatory)] makes one required.', example: "function Get-Greeting {\n    param(\n        [Parameter(Mandatory)][string]$Name,\n        [string]$Greeting = 'Hello'\n    )\n    \"$Greeting, $Name\"\n}" },
  { term: 'try / catch / finally', category: 'Scripting', description: 'Handle errors. Many cmdlet errors do not stop the script, so add -ErrorAction Stop to make catch see them.', example: "try {\n    Get-Item C:\\missing.txt -ErrorAction Stop\n} catch {\n    Write-Warning $_.Exception.Message\n}" },
  { term: 'Write-Output / Write-Host', category: 'Scripting', description: 'Write-Output sends objects down the pipeline; Write-Host only prints to the screen. Use Write-Verbose and Write-Warning for messages.' },
  { term: '$env:', category: 'Scripting', description: 'Read and set environment variables.', example: '$env:PATH\n$env:APP_MODE = "test"' },
  { term: 'Set-ExecutionPolicy', category: 'Scripting', description: 'Control whether scripts may run on Windows. RemoteSigned allows local scripts and signed downloaded ones. -Scope CurrentUser needs no admin rights.', example: 'Set-ExecutionPolicy RemoteSigned -Scope CurrentUser' },
  { term: '-WhatIf / -Confirm', category: 'Scripting', description: 'Many cmdlets that change things support -WhatIf (show what would happen) and -Confirm (ask first).', example: 'Stop-Service spooler -WhatIf' },

  { term: 'Invoke-Command', category: 'Remoting', description: 'Run commands on one or more remote computers with PowerShell remoting (WinRM on Windows).', example: "Invoke-Command -ComputerName web1, web2 -ScriptBlock { Get-Service spooler }" },
  { term: 'Enter-PSSession', category: 'Remoting', description: 'Open an interactive session on a remote computer. Exit-PSSession leaves it.', example: 'Enter-PSSession -ComputerName web1' },
  { term: 'Get-ADUser', category: 'Remoting', description: 'Query Active Directory users. Needs the ActiveDirectory module, from RSAT or a domain controller. Windows only.', example: "Get-ADUser -Filter \"Department -eq 'Sales'\" -Properties EmailAddress" }
];
