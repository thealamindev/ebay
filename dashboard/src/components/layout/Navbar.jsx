import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const Navbar = () => {
  return (
    <header className="h-16 border-b bg-white flex items-center justify-between px-6">
      <h2 className="font-semibold text-lg">Admin Dashboard</h2>

      <Avatar>
        <AvatarFallback>Al-Amin</AvatarFallback>
      </Avatar>
    </header>
  );
};

export default Navbar;
