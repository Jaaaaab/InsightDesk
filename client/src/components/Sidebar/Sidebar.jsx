import "./Sidebar.css";

import {
    MdDashboard,
    MdBarChart,
    MdPeople,
    MdInventory2,
    MdDescription,
    MdSettings,
    MdChevronLeft,
    MdChevronRight,
} from "react-icons/md";

import { useState } from "react";

function Sidebar() {

    const [collapsed, setCollapsed] = useState(false);

    const menu = [

        {
            icon: <MdDashboard />,
            title: "Dashboard"
        },

        {
            icon: <MdBarChart />,
            title: "Sales Analytics"
        },

        {
            icon: <MdPeople />,
            title: "Customers"
        },

        {
            icon: <MdInventory2 />,
            title: "Products"
        },

        {
            icon: <MdDescription />,
            title: "Reports"
        },

        {
            icon: <MdSettings />,
            title: "Settings"
        }

    ];

    return (

        <aside
            className={
                collapsed
                    ? "sidebar collapsed"
                    : "sidebar"
            }
        >

            <div className="logo">

                <h2>

                    {collapsed ? "ID" : "InsightDesk"}

                </h2>

                <button

                    onClick={() => setCollapsed(!collapsed)}

                >

                    {

                        collapsed
                            ? <MdChevronRight />
                            : <MdChevronLeft />

                    }

                </button>

            </div>

            <nav>

                {

                    menu.map((item, index) => (

                        <div

                            key={index}

                            className="menu-item"

                        >

                            <span>

                                {item.icon}

                            </span>

                            {

                                !collapsed &&

                                <p>

                                    {item.title}

                                </p>

                            }

                        </div>

                    ))

                }

            </nav>

            <div className="profile">

                <div className="avatar">

                    MA

                </div>

                {

                    !collapsed && (

                        <div>

                            <h4>Myron Abadia</h4>

                            <p>Business Intelligence Developer</p>

                        </div>

                    )

                }

            </div>

        </aside>

    );

}

export default Sidebar;