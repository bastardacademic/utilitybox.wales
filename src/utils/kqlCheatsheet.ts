/**
 * Reference data for the KQL (Kusto Query Language) cheatsheet. KQL is used in Azure Data Explorer,
 * Azure Monitor Log Analytics, Microsoft Sentinel and Microsoft Defender advanced hunting.
 * Example tables (SigninLogs, SecurityEvent, Heartbeat) are common Log Analytics / Sentinel tables.
 */
import type { CheatSheetEntry } from './cheatsheet';

export const KQL_CHEATSHEET: CheatSheetEntry[] = [
  { term: 'Table | operator', category: 'Basics', description: 'A query starts with a table, and each | passes the rows to the next operator. Filter early to keep queries fast.', example: 'SecurityEvent\n| where TimeGenerated > ago(1h)\n| where EventID == 4625\n| take 10' },
  { term: 'take / limit', category: 'Basics', description: 'Return any few rows, in no particular order. Good for a first look at a table. take and limit are the same.', example: 'SigninLogs | take 10' },
  { term: 'count', category: 'Basics', description: 'Return the number of rows.', example: 'SecurityEvent | where EventID == 4625 | count' },
  { term: 'getschema', category: 'Basics', description: 'List the columns of a table and their types.', example: 'SigninLogs | getschema' },
  { term: 'let', category: 'Basics', description: 'Name a value, a list or a whole query, then use it later. Each let statement ends with a semicolon.', example: 'let lookback = 7d;\nlet admins = dynamic(["alice@contoso.com", "bob@contoso.com"]);\nSigninLogs\n| where TimeGenerated > ago(lookback)\n| where UserPrincipalName in~ (admins)' },
  { term: '// comments', category: 'Basics', description: 'Everything after // on a line is a comment.', example: '// Failed sign-ins in the last day\nSigninLogs | where ResultType != "0"' },
  { term: 'search', category: 'Basics', description: 'Look for a term in every column, and in several tables. Handy but slow: use where on a known column when you can.', example: 'search in (SecurityEvent, Syslog) "malware.exe"' },

  { term: 'where', category: 'Filtering', description: 'Keep rows that match a condition. Combine conditions with and, or and not().', example: 'SigninLogs\n| where TimeGenerated > ago(1d) and ResultType != "0"' },
  { term: '== vs =~', category: 'Filtering', description: '== compares strings with case; =~ ignores case. != and !~ are the "not equal" forms.', example: 'SigninLogs | where AppDisplayName =~ "microsoft teams"' },
  { term: 'has vs contains', category: 'Filtering', description: 'has matches a whole term and uses the index, so it is fast. contains matches any substring and is slower. Both ignore case; has_cs and contains_cs do not.', example: 'Syslog | where SyslogMessage has "failed"\nSyslog | where SyslogMessage contains "fail"' },
  { term: 'in / !in / in~', category: 'Filtering', description: 'Match any value in a list. in~ ignores case.', example: 'SecurityEvent | where EventID in (4624, 4625, 4740)' },
  { term: 'startswith / endswith', category: 'Filtering', description: 'Match the start or end of a string. Both ignore case.', example: 'SecurityEvent | where Computer startswith "web"' },
  { term: 'matches regex', category: 'Filtering', description: 'Match a regular expression. Powerful but slow, so filter with other operators first.', example: 'Syslog | where SyslogMessage matches regex @"user=\\w+"' },
  { term: 'between', category: 'Filtering', description: 'Match a range of numbers or times, including both ends.', example: 'Perf | where CounterValue between (80 .. 100)' },
  { term: 'isempty() / isnotempty()', category: 'Filtering', description: 'Test for empty strings or nulls. isnull() and isnotnull() test for nulls only.', example: 'SigninLogs | where isnotempty(IPAddress)' },

  { term: 'project', category: 'Columns', description: 'Choose, rename and calculate the columns to return.', example: 'SigninLogs\n| project TimeGenerated, User = UserPrincipalName, IPAddress' },
  { term: 'project-away / project-rename', category: 'Columns', description: 'Drop some columns, or rename one, and keep the rest.', example: 'SigninLogs | project-away *Details*\nSigninLogs | project-rename User = UserPrincipalName' },
  { term: 'extend', category: 'Columns', description: 'Add a calculated column and keep all the others.', example: 'SecurityEvent\n| extend Hour = datetime_part("hour", TimeGenerated)' },
  { term: 'distinct', category: 'Columns', description: 'Return each unique combination of the given columns.', example: 'SigninLogs | distinct UserPrincipalName, AppDisplayName' },
  { term: 'sort by / order by', category: 'Columns', description: 'Sort rows. The default is descending, unlike SQL; add asc for ascending. sort and order are the same.', example: 'SigninLogs | sort by TimeGenerated asc' },
  { term: 'top', category: 'Columns', description: 'Return the first N rows by a column. Quicker than sort followed by take.', example: 'Perf | top 10 by CounterValue desc' },

  { term: 'summarize ... by', category: 'Aggregation', description: 'Group rows and calculate totals for each group.', example: 'SigninLogs\n| summarize Attempts = count() by UserPrincipalName, ResultType' },
  { term: 'bin()', category: 'Aggregation', description: 'Round times or numbers into buckets, to count per hour, per day and so on.', example: 'SecurityEvent\n| summarize count() by bin(TimeGenerated, 1h)' },
  { term: 'count() / countif()', category: 'Aggregation', description: 'Count rows, or only the rows where a condition is true.', example: 'SigninLogs\n| summarize Total = count(), Failed = countif(ResultType != "0") by UserPrincipalName' },
  { term: 'dcount()', category: 'Aggregation', description: 'Count distinct values. The result is an estimate, which is accurate enough for most uses and fast on big tables.', example: 'SigninLogs | summarize Users = dcount(UserPrincipalName) by AppDisplayName' },
  { term: 'sum() / avg() / min() / max()', category: 'Aggregation', description: 'The usual totals, for each group.', example: 'Perf\n| where CounterName == "% Processor Time"\n| summarize avg(CounterValue), max(CounterValue) by Computer' },
  { term: 'percentile()', category: 'Aggregation', description: 'The value below which a given percentage of results fall, such as the 95th percentile of response times.', example: 'AppRequests | summarize percentile(DurationMs, 95) by Name' },
  { term: 'arg_max()', category: 'Aggregation', description: 'For each group, return the row with the highest value of a column. arg_max(TimeGenerated, *) gives the latest row of each group.', example: 'Heartbeat\n| summarize arg_max(TimeGenerated, *) by Computer' },
  { term: 'make_list() / make_set()', category: 'Aggregation', description: 'Collect the values of each group into an array. make_set removes duplicates.', example: 'SigninLogs\n| summarize IPs = make_set(IPAddress) by UserPrincipalName' },

  { term: 'ago() / now()', category: 'Time', description: 'Times relative to now. Units: d (days), h (hours), m (minutes), s (seconds).', example: 'SigninLogs | where TimeGenerated > ago(30m)' },
  { term: 'datetime()', category: 'Time', description: 'A fixed date and time. Times are in UTC.', example: 'SigninLogs\n| where TimeGenerated between (datetime(2026-12-01) .. datetime(2026-12-02))' },
  { term: 'startofday() / startofweek()', category: 'Time', description: 'Round a time down to the start of its day, week, month or year.', example: 'SigninLogs | where TimeGenerated > startofday(now())' },
  { term: 'format_datetime()', category: 'Time', description: 'Show a time as text in a chosen format.', example: 'SigninLogs | extend Day = format_datetime(TimeGenerated, "yyyy-MM-dd")' },
  { term: 'Time arithmetic', category: 'Time', description: 'Subtract two times to get a timespan, and compare timespans with values like 5m.', example: 'SigninLogs\n| extend MinutesAgo = (now() - TimeGenerated) / 1m\n| where MinutesAgo < 15' },

  { term: 'strcat() / tolower()', category: 'Strings and dynamic data', description: 'Join strings, and change their case.', example: 'SecurityEvent | extend Who = strcat(Account, " on ", Computer)' },
  { term: 'split()', category: 'Strings and dynamic data', description: 'Split a string into an array. Index from 0.', example: 'SigninLogs | extend Domain = tostring(split(UserPrincipalName, "@")[1])' },
  { term: 'extract()', category: 'Strings and dynamic data', description: 'Pull out the part of a string that matches a regex capture group.', example: 'Syslog | extend User = extract(@"user=(\\w+)", 1, SyslogMessage)' },
  { term: 'parse', category: 'Strings and dynamic data', description: 'Break a string into new columns using fixed text around each value. * skips text.', example: 'Syslog\n| parse SyslogMessage with * "user=" User " from " SourceIP " " *' },
  { term: 'tostring() / toint() / todouble()', category: 'Strings and dynamic data', description: 'Convert values, for example after reading them from dynamic (JSON) data.', example: 'T | extend Port = toint(Properties.port)' },
  { term: 'parse_json() and dynamic', category: 'Strings and dynamic data', description: 'Turn JSON text into a dynamic value, then read fields with dots or brackets.', example: 'print j = parse_json(\'{"user": "ada", "roles": ["admin", "dev"]}\')\n| extend User = tostring(j.user), FirstRole = tostring(j.roles[0])' },
  { term: 'mv-expand', category: 'Strings and dynamic data', description: 'Turn each item in an array into its own row.', example: 'SigninLogs\n| mv-expand Policy = ConditionalAccessPolicies\n| extend PolicyName = tostring(Policy.displayName)' },
  { term: 'iff() / case()', category: 'Strings and dynamic data', description: 'Choose a value by condition. case() takes several condition and value pairs, then a default.', example: 'Perf\n| extend Level = case(CounterValue > 90, "High", CounterValue > 70, "Medium", "Low")' },

  { term: 'join', category: 'Combining tables', description: 'Match rows from two tables on a shared column. The default kind is innerunique, which removes duplicate keys on the left first, so say kind=inner or kind=leftouter if that is what you want.', example: 'SigninLogs\n| join kind=inner (\n    AuditLogs | project CorrelationId, OperationName\n) on CorrelationId' },
  { term: 'union', category: 'Combining tables', description: 'Stack rows from several tables. withsource adds a column with each row\'s table name.', example: 'union withsource=Table SecurityEvent, Syslog\n| where TimeGenerated > ago(1h)\n| summarize count() by Table' },
  { term: 'datatable', category: 'Combining tables', description: 'Make a small table inside the query, for lookups or testing.', example: 'let Watchlist = datatable(IP: string, Note: string) [\n    "203.0.113.5", "Known scanner"\n];\nSigninLogs | join kind=inner Watchlist on $left.IPAddress == $right.IP' },
  { term: 'materialize()', category: 'Combining tables', description: 'Run a sub-query once and reuse its result, when a let query is used more than once.', example: 'let failed = materialize(SigninLogs | where ResultType != "0");\nfailed | count' },

  { term: 'render', category: 'Charts', description: 'Draw the result as a chart: timechart, barchart, columnchart, piechart and others. Put it last.', example: 'SigninLogs\n| summarize count() by bin(TimeGenerated, 1h)\n| render timechart' },
  { term: 'make-series', category: 'Charts', description: 'Build a time series with a value for every step, filling gaps with a default. Useful for charts and anomaly functions.', example: 'SigninLogs\n| make-series Signins = count() default = 0 on TimeGenerated from ago(7d) to now() step 1h\n| render timechart' }
];
