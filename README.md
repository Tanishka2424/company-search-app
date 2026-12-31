# FileSure Company Search

Search 600 companies by current name, former name or CIN, with state and status filters.

## Run

Needs Node.js 22.12+ or 24+.

```bash
npm install
npm run dev     # start the app
npm test        # parser and search tests
npm run build   # type check and production build
```

The data file is `public/companies.csv`.

## Search and ranking

1. Exact CIN, then partial CIN (6+ characters, starting with U or L)
2. Exact current name
3. Exact former name
4. Every typed word starts a word in the current name, then in the former name
5. Typo-tolerant matching (Fuse.js, 4+ characters), only when nothing above matches

Matching ignores case and punctuation and treats "Pvt Ltd" as "Private Limited".
Exact name matches ignore the legal suffix (Private Limited, Limited, LLP).
A typed suffix ranks that exact form first.

## Data observations

- CINs are unique, but many companies share a name, so every result shows its CIN.
- 90 companies have one former name each. Many former names match another company's current name, so results say which one matched.
- The file has no name-change date, address or data as-of date.

## Design choices

Search runs in the browser because the dataset is small. For a much larger registry,
I would move it behind an API backed by PostgreSQL trigram indexes.

## Limitations

- Typo matching can include loose results lower down the list.
- There are no automated UI tests.
- Not tested in Safari, on a physical phone or with a screen reader.# FileSure Company Search

Search 600 companies by current name, former name or CIN, with state and status filters.

## Run

Needs Node.js 22.12+ or 24+.

```bash
npm install
npm run dev     # start the app
npm test        # parser and search tests
npm run build   # type check and production build
```

The data file is `public/companies.csv`.

## Search and ranking

1. Exact CIN, then partial CIN (6+ characters, starting with U or L)
2. Exact current name
3. Exact former name
4. All words match the current name, then the former name
5. Typo-tolerant matching (Fuse.js), only when nothing above matches

Matching ignores case and punctuation and treats "Pvt Ltd" as "Private Limited".
A typed legal suffix ranks that exact form first.

## Data observations

- CINs are unique, but many companies share a name, so every result shows its CIN.
- 90 companies have one former name each. Many former names match another company's current name, so results say which one matched.
- The file has no name-change date, address or data as-of date.

## Design choices

Search runs in the browser because the dataset is small. For a much larger registry,
I would move it behind an API backed by PostgreSQL trigram indexes.

## Limitations

- Typo matching can include loose results lower down the list.
- There are no automated UI tests.
- Not tested in Safari, on a physical phone or with a screen reader.