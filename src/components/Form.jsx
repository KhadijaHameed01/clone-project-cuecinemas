
const Form = () => {
  return (
    <section className="bg-img bg-cover bg-center w-full h-[300px] bg-[#333333] flex flex-col justify-center items-center relative">
      <form className="w-full max-w-sm space-y-2 absolute top-[80px] left-0 right-0 px-2">
        <label htmlFor="email" className="block">
          <input
            type="email"
            placeholder="Email"
            required
            className="w-full h-[25px] px-3 bg-[#282828] text-white text-sm italic placeholder-gray-400 focus:outline-none"
          />
        </label>
        <label htmlFor="password" className="block">
          <input
            type="password"
            placeholder="Password"
            required
            className="w-full h-[25px] px-3 bg-[#282828] text-white text-sm italic placeholder-gray-400 focus:outline-none"
          />
        </label>
      </form>

      <ul className="flex justify-center items-center mt-3 text-[#fdc729] font-gotham text-[14px]">
        <li>
          <a href="https://cuecinemas.com/Browsing/Loyalty/ForgotPassword">
            Forgot Password?
          </a>
        </li>
        <li  className='pr-1 text-gray-400 font-mono'>|</li>
        <li>
          <a href="https://cuecinemas.com/Browsing/Loyalty/MembershipPrograms/1">
            Sign Up
          </a>
        </li>
        <li className='pr-1 text-gray-400 font-mono'>|</li>
        <li>
          <a href="https://cuecinemas.com/browsing?login-failed">
            Sign In
          </a>
        </li>
      </ul>
    </section>
  )
}

export default Form
