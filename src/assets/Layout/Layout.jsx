import React from 'react';
import { Outlet } from 'react-router';
import Header from '../../Pages/Header';
import Latest from '../Component/latest';
import Navbar from '../Component/Nacbar/Navbar';
import LeftAside from '../Component/LeftAside/LeftAside';
import RightAside from '../Component/RightAside/RightAside';


const Layout = () => {
    return (
      <div>
        <Header></Header>
        <section>
          <Latest></Latest>
        </section>
        <nav>
          <Navbar></Navbar>
        </nav>

        <main className="w-11/12 mx-auto  grid grid-cols-12">
          <aside className="col-span-3 sticky h-fit top-0">
            <LeftAside>
              
            </LeftAside>
          </aside>
          <section className="main col-span-6">
            <Outlet></Outlet>
          </section>
          <aside className="col-span-3">
            <RightAside></RightAside>
          </aside>
        </main>
      </div>
    );
};

export default Layout;