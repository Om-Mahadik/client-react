export default function AuthForm({
  isLogin,
  formData,
  handleChange,
  handleSubmit,
}) {
  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-8 w-full mt-2"
    >
      <div className="flex flex-col gap-6 w-full">
        
        {!isLogin && (
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full bg-transparent border-b border-gray-200 pb-3 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:border-gray-400 transition-colors tracking-wide"
            required
          />
        )}

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          className="w-full bg-transparent border-b border-gray-200 pb-3 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:border-gray-400 transition-colors tracking-wide"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full bg-transparent border-b border-gray-200 pb-3 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:border-gray-400 transition-colors tracking-wide"
          required
        />
      </div>

      <button
        type="submit"
        className="bg-[#ebebeb] hover:bg-gray-200 text-[#6d6d6d] font-medium text-xs px-10 py-2.5 rounded-lg transition-colors tracking-wide mx-auto block shadow-sm mt-4"
      >
        Submit
      </button>
    </form>
  );
}