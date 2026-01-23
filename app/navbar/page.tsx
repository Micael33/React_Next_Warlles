import Navbar from './components/NavBar';

export default function NavbarPage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        paddingTop: '60px',
      }}
    >
      <Navbar />
    </main>
  );
}
