import { useEffect, useRef, useState } from 'react';
import logo from '../../assets/react.svg'
import './AppBar.css'

const AppBar = () => {
    const [isCatalogosOpen, setIsCatalogosOpen] = useState(false);
    const dropdownRef = useRef(null);

    const toggleCatalogos = () => {
        setIsCatalogosOpen(!isCatalogosOpen);
    };

    useEffect(() => {
        function handleClickOutside(event) {
            if (isCatalogosOpen && dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsCatalogosOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isCatalogosOpen]);

    return (
        <div className='appbar'>
            <div className='appbar-link'><a><img src={logo} alt='logo'/></a></div>

            <div className='appbar-link'>
                <a onClick={toggleCatalogos} ref={dropdownRef}><h2>Catálogos</h2></a>
                {isCatalogosOpen && (
                    <div className='Dropdown-menu'>
                        <a className='Dropdown-item'> Hortensias </a>
                        <a className='Dropdown-item'> Flores preservadas </a>
                    </div>
                )}
            </div>

            <div className='appbar-link'><a><h2>Blog</h2></a></div>
        </div>
    )
}

export default AppBar
