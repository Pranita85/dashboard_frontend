// import React, { useState } from 'react';
// import { Header } from './Header';
// import { Sidebar } from './Sidebar';

// interface LayoutProps {
//   children: React.ReactNode;
// }

// export const Layout: React.FC<LayoutProps> = ({ children }) => {
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

//   return (
//     <div className="min-h-screen bg-background">
//       <Header />
//       <div className="flex">
//         <Sidebar
//           collapsed={sidebarCollapsed}
//           onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
//         />
//         <main
//           className={`flex-1 transition-all duration-300 ${
//             sidebarCollapsed ? 'ml-16' : 'ml-64'
//           } p-6 min-h-[calc(100vh-4rem)]`}
//         >
//           {children}
//         </main>
//       </div>
//     </div>
//   );
// };

// export default Layout;


import React, { useState } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
        <main className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? 'ml-16' : 'ml-64'} p-6 min-h-[calc(100vh-4rem)]`}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;