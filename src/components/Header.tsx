import { Link } from "@tanstack/react-router";

export default function Header() {
  return (
    <>
      <header className="p-4 flex items-center gap-2 text-black border">
        <Link to={'/'} className="hover:underline">Home</Link>
        <Link to={'/about'} className="hover:underline">About</Link>
        <Link to={'/post'} className="hover:underline">post</Link>
        <Link to={'/contact'} className="hover:underline">Contact</Link>
      </header>
    </>
  )
}
