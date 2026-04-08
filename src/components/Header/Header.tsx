import { Logo } from "./Logo";
import { Menu } from "./Menu";
export function Header(){

    return (
        <header className="bg-blue-600 py-4 text-white">
            <div className="conteiner mx-auto flex justify-between items-center">
                    <Logo />

                    <Menu />
           </div>
        </header>
    );
}