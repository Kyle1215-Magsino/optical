const AppointmentForm = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-accent to-white">
      <div className="max-w-3xl mx-auto bg-white/90 backdrop-blur-lg p-10 rounded-3xl shadow-2xl">
        <h2 className="text-3xl font-bold text-center text-primary mb-10">Book an Appointment</h2>
        <form className="grid gap-6">
          <input type="text" placeholder="Full Name" className="border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-primary outline-none" />
          <input type="email" placeholder="Email Address" className="border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-primary outline-none" />
          <input type="text" placeholder="Preferred Doctor" className="border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-primary outline-none" />
          <div className="flex flex-col md:flex-row gap-4">
            <input type="date" className="border border-gray-300 p-3 rounded-xl flex-1 focus:ring-2 focus:ring-primary outline-none" />
            <input type="time" className="border border-gray-300 p-3 rounded-xl flex-1 focus:ring-2 focus:ring-primary outline-none" />
          </div>
          <button className="bg-primary text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition">
            Submit
          </button>
        </form>
      </div>
    </section>
  );
};
export default AppointmentForm;
