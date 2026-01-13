import SignInDialog from "./SignInDialog"


export default function Header() {
  return (
    <header className="border-b bg-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold">
          BuildForce<span className="text-orange-500">Link</span>
        </h1>

        <nav className="flex items-center gap-6 text-sm text-gray-700">
          <a href="#">Help</a>
          <a href="#">Sign Up</a>
          <a href="#">About</a>
          <a href="#">How it Works</a>
          <SignInDialog />

        </nav>
      </div>
    </header>
  )
}
