# LocalWallet

Aplikasi pencatat keuangan pribadi yang 100% offline. Semua data tersimpan aman di perangkat Anda.

## Fitur

- **Dashboard** - Lihat total saldo, ringkasan bulanan, dan transaksi terbaru
- **Pencatatan Cepat** - Tambah transaksi pemasukan/pengeluaran dengan mudah
- **Kategori** - Kategori default + custom dengan icon dan warna
- **Statistik** - Pie chart pengeluaran per kategori
- **Backup/Restore** - Export dan import data dalam format JSON
- **Mode Gelap** - Support light dan dark mode

## Tech Stack

- React Native (Expo)
- TypeScript
- expo-sqlite (database lokal)
- expo-router (navigation)
- victory-native (charts)
- React Context (state management)

## Struktur Project

```
app/                    # Screens (Expo Router)
├── (tabs)/             # Tab screens (Home, Stats, Settings)
├── add-transaction.tsx # Modal tambah transaksi
├── transaction/[id].tsx # Edit transaksi
└── categories.tsx      # Kelola kategori

components/             # Reusable components
├── dashboard/          # Dashboard components
├── transaction/        # Transaction form components
├── stats/              # Chart components
└── ui/                 # Generic UI components

contexts/               # React Context providers
database/               # SQLite operations
types/                  # TypeScript interfaces
utils/                  # Utility functions
```

## Menjalankan Aplikasi

```bash
# Install dependencies
npm install

# Start Expo dev server
npm start

# Run on Android
npm run android
```

## Database Schema

### Categories
| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER | Primary key |
| name | TEXT | Nama kategori |
| icon | TEXT | Nama icon |
| color | TEXT | Warna hex |
| type | TEXT | 'income' / 'expense' |
| is_default | INTEGER | Kategori default (1/0) |
| created_at | TEXT | Timestamp |

### Transactions
| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER | Primary key |
| amount | REAL | Jumlah transaksi |
| type | TEXT | 'income' / 'expense' |
| category_id | INTEGER | Foreign key ke categories |
| date | TEXT | Tanggal transaksi |
| note | TEXT | Catatan (optional) |
| created_at | TEXT | Timestamp |

## Backup & Restore

Data dapat diexport ke file JSON dan diimport kembali melalui menu Settings.

Format backup:
```json
{
  "version": "1.0",
  "exported_at": "2024-01-01T00:00:00.000Z",
  "categories": [...],
  "transactions": [...]
}
```

## License

MIT
