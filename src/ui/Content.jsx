function Content() {
  return (
    <div className="bg-black min-h-screen w-full pt-30 grid md:grid-cols-12 grid-cols-1 gap-20">
      <div className="md:col-span-4 col-span-1 bg-pink-500 -translate-y-10 m-5">
        Hello
      </div>
      <div className="md:col-span-5 col-span-1 bg-yellow-500 m-5">
        Hello there
      </div>
      <div className="md:col-span-3 col-span-1 bg-green-500 m-5">
        Hi
      </div>
    </div>
  );
}

export default Content