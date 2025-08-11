export default function Contact() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-800 via-indigo-900 to-black text-white flex flex-col items-center justify-center p-10">
      <h1 className="text-4xl font-bold mb-4">Contact Me</h1>
      <p className="max-w-2xl text-center mb-6">
        I would love to hear from you! Whether you have a project in mind, want to
        collaborate, or just say hello, feel free to reach out.
      </p>
      <div className="text-center">
        <p>Email: <a href="mailto:calebmwaura1@gmail.com" className="text-purple-400 hover:underline">calebmwaura@gmail.com</a></p>
        <p>Phone: <span className="text-purple-400">+254 713 148497</span></p>
      </div>
    </main>
  );
}
