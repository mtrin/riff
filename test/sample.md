# Sample

```riff
schema.immutable[url,fsfile,fsdir,partOf,not,is,only,date]
schema.immutable[date].is[rare]
date[YYYY-MM-DD].is[format]
output.not[added-scope,added-exception,imported-context]
fsdir.partOf[stale].is[cold].not[delete]
fsfile[./tools/scripts/daily-report.sh].partOf[com.example.daily-report,reports].is[active]
fsdir[~/ref/Example].partOf[reference,clones]
url[https://example.com/a?b=c].partOf[reference]
date[2026-10-22]
```

Plain text after.

- list item
  ~~~Riff
  fsdir[./x].not[repo]
  ~~~

```riff
fsdir[./x].not[repo]
```
