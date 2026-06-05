const ProductModal = () => {
  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-[1px] flex items-center justify-center">
      <div className="w-lg bg-white rounded-md shadow-xl">
        {/* Header */}
        <header></header>

        {/* Body */}
        <main className="p-5"></main>
      </div>
    </div>
  );
};

export default ProductModal;
