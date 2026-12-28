import { useState } from "react";
import { registerUser } from "./authService";

export const Register = () => {
  const [userData, setUserData] = useState({
    username:"",
    email:"",
    password:""
  });

  const handleChange = (e)=>{
    const{name,value}= e.target;
    setUserData((prev)=>({
      ...prev,
      [name]:value
    }))
  }

  const handleSubmit = async(e)=>{
    e.preventDefault();
    try{
      const data= await registerUser(userData);
      localStorage.setItem("token", data.token);
      console.log(data);
    }catch(error){
      console.log(error);
    }
  }


  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto grid min-h-screen max-w-7xl lg:grid-cols-2">
        <section className="flex items-center justify-center px-6 py-12 sm:px-10 lg:px-16">
          <div className="w-full max-w-md">
            <a href="/" className="mb-12 inline-flex items-center gap-3" aria-label="TeamFlow home">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-lg font-bold text-white">
                T
              </span>
              <span className="text-xl font-semibold tracking-tight">teamflow</span>
            </a>

            <div className="mb-8">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-indigo-600">
                Get started for free
              </p>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Create your account</h1>
              <p className="mt-3 text-base leading-7 text-slate-500">
                Bring your team together and make great work happen.
              </p>
            </div>

            <form className="space-y-5">
              <div>
                <label htmlFor="full-name" className="mb-2 block text-sm font-medium text-slate-700">
                  Username
                </label>
                <input
                  id="full-name"
                  name="username"
                  value={userData.username}
                  onChange={handleChange}
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">
                  Work email
                </label>
                <input
                  id="email"
                  name="email"
                  value={userData.email}
                  onChange={handleChange}
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                />
              </div>

              <div>
                <label htmlFor="password" className="mb-2 block text-sm font-medium text-slate-700">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  value={userData.password}
                  onChange={handleChange}
                  type="password"
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                />
                <p className="mt-2 text-xs text-slate-500">Use at least 8 characters.</p>
              </div>

              <label className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                <input
                  type="checkbox"
                  name="terms"
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
                <span>
                  I agree to the <a href="#" className="font-medium text-indigo-600 hover:text-indigo-700">Terms of Service</a>
                  {" "}and <a href="#" className="font-medium text-indigo-600 hover:text-indigo-700">Privacy Policy</a>.
                </span>
              </label>

              <button
                type="button"
                onClick={handleSubmit}
                className="w-full rounded-xl bg-indigo-600 px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200"
              >
                Create account
              </button>
            </form>

            <p className="mt-8 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <a href="/login" className="font-semibold text-indigo-600 hover:text-indigo-700">
                Sign in
              </a>
            </p>
          </div>
        </section>

        <aside className="relative hidden overflow-hidden bg-indigo-700 px-12 py-16 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-indigo-500/40" />
          <div className="absolute -bottom-48 -left-24 h-[32rem] w-[32rem] rounded-full border-[64px] border-indigo-500/30" />

          <div className="relative z-10 flex items-center gap-2 text-sm font-medium text-indigo-100">
            <span className="h-2 w-2 rounded-full bg-emerald-300" />
            A clearer way to work together
          </div>

          <div className="relative z-10 max-w-lg">
            <div className="mb-8 flex -space-x-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-indigo-700 bg-amber-200 text-sm font-bold text-amber-900">AM</span>
              <span className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-indigo-700 bg-rose-200 text-sm font-bold text-rose-900">JL</span>
              <span className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-indigo-700 bg-cyan-200 text-sm font-bold text-cyan-900">SK</span>
              <span className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-indigo-700 bg-white/15 text-xs font-semibold text-white">+8</span>
            </div>
            <blockquote className="text-3xl font-semibold leading-snug tracking-tight">
              “TeamFlow gives us the focus to do our best work, together.”
            </blockquote>
            <p className="mt-6 text-sm text-indigo-200">Alex Morgan <span className="mx-2">·</span> Product lead</p>
          </div>

          <p className="relative z-10 text-sm text-indigo-200">Plan better. Share progress. Keep moving.</p>
        </aside>
      </div>
    </main>
  )
}
