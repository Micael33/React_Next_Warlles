import { ProductList } from './components/ProductList';

export default function ProductsPage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <ProductList />
    </main>
  );
}
