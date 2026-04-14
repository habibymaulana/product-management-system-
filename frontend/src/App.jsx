import { useEffect, useMemo, useState } from 'react'

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') ?? 'http://localhost:5186'
const PRODUCTS_ENDPOINT = `${API_BASE_URL}/api/Product`

const emptyForm = {
  name: '',
  price: '',
}

function formatCurrency(value) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(Number(value) || 0)
}

function App() {
  const [products, setProducts] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [search, setSearch] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [apiConnected, setApiConnected] = useState(false)

  const filteredProducts = useMemo(() => {
    const keyword = search.trim().toLowerCase()

    return products.filter((product) => {
      if (!keyword) return true

      return (
        product.name.toLowerCase().includes(keyword) ||
        String(product.id).includes(keyword)
      )
    })
  }, [products, search])

  const totalInventoryValue = useMemo(
    () => products.reduce((total, product) => total + Number(product.price || 0), 0),
    [products],
  )

  const averagePrice = products.length ? totalInventoryValue / products.length : 0
  const highestPrice = products.length
    ? Math.max(...products.map((product) => Number(product.price || 0)))
    : 0

  async function loadProducts() {
    setIsLoading(true)

    try {
      const response = await fetch(PRODUCTS_ENDPOINT)

      if (!response.ok) {
        throw new Error('Gagal mengambil data produk dari API.')
      }

      const data = await response.json()
      setProducts(data)
      setApiConnected(true)
    } catch {
      setApiConnected(false)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadProducts()
  }, [])

  function resetForm() {
    setForm(emptyForm)
    setEditingId(null)
  }

  function handleInputChange(event) {
    const { name, value } = event.target

    setForm((current) => ({
      ...current,
      [name]: value,
    }))
  }

  function handleEdit(product) {
    setEditingId(product.id)
    setForm({
      name: product.name,
      price: String(product.price),
    })
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const trimmedName = form.name.trim()
    const parsedPrice = Number(form.price)

    if (!trimmedName) {
      return
    }

    if (Number.isNaN(parsedPrice) || parsedPrice <= 0) {
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch(
        editingId ? `${PRODUCTS_ENDPOINT}/${editingId}` : PRODUCTS_ENDPOINT,
        {
          method: editingId ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            ...(editingId ? { id: editingId } : {}),
            name: trimmedName,
            price: parsedPrice,
          }),
        },
      )

      if (!response.ok) {
        throw new Error(
          editingId ? 'Gagal memperbarui produk.' : 'Gagal menambahkan produk.',
        )
      }

      resetForm()
      await loadProducts()
    } catch {
      setApiConnected(false)
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleDelete(productId) {
    setIsSubmitting(true)

    try {
      const response = await fetch(`${PRODUCTS_ENDPOINT}/${productId}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('Gagal menghapus produk.')
      }

      if (editingId === productId) {
        resetForm()
      }

      await loadProducts()
    } catch {
      setApiConnected(false)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="app-shell">
      <section className="topbar">
        <div className="brand-block">
          <img
            className="brand-logo"
            src="/producto-logo.png"
            alt="PRODUCTO Admin Dashboard logo"
          />
          <div>
            <p className="topbar-label">Product Management System</p>
            <h1>Admin Dashboard Producto</h1>
          </div>
        </div>

        <div className="topbar-actions">
          <span className={`connection-chip ${apiConnected ? 'online' : 'offline'}`}>
            <span className="connection-dot" />
            {apiConnected ? 'API Connected' : 'API Offline'}
          </span>
          <button type="button" className="secondary-button" onClick={loadProducts}>
            Refresh
          </button>
        </div>
      </section>

      <section className="overview-grid">
        <article className="overview-card accent-card">
          <p>Total Produk</p>
          <strong>{products.length}</strong>
          <span>Jumlah item yang tersimpan di database</span>
        </article>
        <article className="overview-card">
          <p>Total Nilai Produk</p>
          <strong>{formatCurrency(totalInventoryValue)}</strong>
          <span>Akumulasi harga semua produk</span>
        </article>
        <article className="overview-card">
          <p>Rata-rata Harga Produk</p>
          <strong>{formatCurrency(averagePrice)}</strong>
          <span>Harga rata-rata produk</span>
        </article>
        <article className="overview-card">
          <p>Harga Tertinggi</p>
          <strong>{formatCurrency(highestPrice)}</strong>
          <span>Nilai produk tertinggi saat ini</span>
        </article>
      </section>

      <section className="workspace-grid">
        <aside className="panel form-panel">
          <div className="panel-header">
            <div>
              <p className="section-label">Form Produk</p>
              <h2>{editingId ? 'Edit Produk' : 'Tambah Produk'}</h2>
            </div>
            {editingId ? (
              <button type="button" className="ghost-button" onClick={resetForm}>
                Batal
              </button>
            ) : null}
          </div>

          <form className="product-form" onSubmit={handleSubmit}>
            <label>
              Nama produk
              <input
                name="name"
                type="text"
                placeholder="Contoh: Laptop Asus"
                value={form.name}
                onChange={handleInputChange}
              />
            </label>

            <label>
              Harga produk
              <input
                name="price"
                type="number"
                min="0"
                step="0.01"
                placeholder="Contoh: 1200000"
                value={form.price}
                onChange={handleInputChange}
              />
            </label>

            <button type="submit" className="primary-button" disabled={isSubmitting}>
              {isSubmitting
                ? 'Menyimpan...'
                : editingId
                  ? 'Simpan Perubahan'
                  : 'Tambah Produk'}
            </button>
          </form>

          <div className="helper-card">
            <p className="section-label">Fungsi Dashboard</p>
            <ul>
              <li>Menampilkan ringkasan jumlah produk dan informasi harga secara cepat.</li>
              <li>Membantu admin menambahkan, mengubah, dan menghapus data produk.</li>
              <li>Memudahkan pencarian produk melalui kolom pencarian pada tabel.</li>
            </ul>
          </div>
        </aside>

        <section className="panel table-panel">
          <div className="panel-header">
            <div>
              <p className="section-label">Daftar Produk</p>
              <h2>Data Product Management</h2>
            </div>

            <input
              className="search-input"
              type="search"
              placeholder="Cari nama atau id produk"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          {isLoading ? (
            <div className="table-empty">Memuat data dari server...</div>
          ) : filteredProducts.length === 0 ? (
            <div className="table-empty">
              <strong>Belum ada data produk.</strong>
              <p>Tambahkan produk baru melalui form di sebelah kiri.</p>
            </div>
          ) : (
            <div className="table-wrapper">
              <div className="table-head">
                <span>ID</span>
                <span>Nama Produk</span>
                <span>Harga</span>
                <span>Aksi</span>
              </div>

              <div className="table-body">
                {filteredProducts.map((product) => (
                  <article className="table-row" key={product.id}>
                    <span className="cell-id">#{product.id}</span>
                    <span className="cell-name">{product.name}</span>
                    <span className="cell-price">{formatCurrency(product.price)}</span>
                    <div className="cell-actions">
                      <button
                        type="button"
                        className="secondary-button"
                        onClick={() => handleEdit(product)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="danger-button"
                        onClick={() => handleDelete(product.id)}
                        disabled={isSubmitting}
                      >
                        Hapus
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </section>
      </section>
    </main>
  )
}

export default App
