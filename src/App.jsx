import ProductList from "./components/ProductList";
import Header from "./components/Header";

function App() {
  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-100 p-6">
        <h1 className="text-3xl font-bold mb-6">PRODUCT CATALOG</h1>

        <ProductList />
      </div>
    </>
  );
}

export default App;
