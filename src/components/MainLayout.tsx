import { useState } from "react";
import { useNavigate, useLocation, Outlet } from "react-router-dom";
import {
  PenLine, ChevronLeft, ChevronRight, Plug, Settings, Trash2,
  Sun, Moon, LogOut, Menu,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { chatSessions, currentUser } from "@/data/dummyData";
import { useTheme } from "@/contexts/ThemeContext";
import expressIcon from "@/assets/express-icon.png";

const MainLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  const grouped = {
    Today: chatSessions.filter((c) => c.group === "Today"),
    Yesterday: chatSessions.filter((c) => c.group === "Yesterday"),
    "Last 7 days": chatSessions.filter((c) => c.group === "Last 7 days"),
  };

  const activeChatId = location.pathname.startsWith("/chat/")
    ? location.pathname.split("/chat/")[1]
    : null;

  const sidebarWidth = collapsed ? "w-12" : "w-[280px]";

  return (
    <div className="min-h-screen flex">
      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setMobileSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 flex flex-col bg-sidebar border-r border-sidebar-border transition-all duration-300 ${sidebarWidth} ${
          mobileSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-3 border-b border-sidebar-border">
          {!collapsed && (
            <button onClick={() => navigate("/")} className="flex items-center gap-2">
              <img src={expressIcon} alt="Express" className="w-5 h-5 object-contain" />
              <span className="font-semibold text-sidebar-accent-foreground text-sm">Express</span>
            </button>
          )}
          {collapsed && (
            <button onClick={() => navigate("/")} className="mx-auto">
              <img src={expressIcon} alt="Express" className="w-5 h-5 object-contain" />
            </button>
          )}
          {!collapsed && (
            <button
              onClick={() => setCollapsed(true)}
              className="p-1 rounded-md hover:bg-sidebar-accent text-sidebar-foreground"
            >
              <ChevronLeft size={16} />
            </button>
          )}
        </div>

        {/* New Chat */}
        <div className="p-2">
          <button
            onClick={() => navigate("/")}
            className={`flex items-center gap-2 w-full rounded-lg px-3 py-2 text-sm text-sidebar-foreground hover:bg-sidebar-accent transition-colors ${
              collapsed ? "justify-center" : ""
            }`}
          >
            <PenLine size={collapsed ? 20 : 16} className="shrink-0" />
            {!collapsed && <span>New Chat</span>}
          </button>
        </div>

        {/* Chat history */}
        {!collapsed && (
          <div className="flex-1 overflow-y-auto px-2 space-y-4">
            {Object.entries(grouped).map(([group, chats]) =>
              chats.length > 0 ? (
                <div key={group}>
                  <p className="text-[11px] font-medium text-muted-foreground px-3 py-1 uppercase tracking-wider">
                    {group}
                  </p>
                  {chats.map((chat) => (
                    <button
                      key={chat.id}
                      onClick={() => navigate(`/chat/${chat.id}`)}
                      className={`group w-full flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
                        activeChatId === chat.id
                          ? "bg-sidebar-accent text-sidebar-accent-foreground"
                          : "text-sidebar-foreground hover:bg-sidebar-accent/50"
                      }`}
                    >
                      <span className="truncate text-left">{chat.title}</span>
                      <Trash2
                        size={14}
                        className="opacity-0 group-hover:opacity-60 hover:!opacity-100 shrink-0 ml-2"
                      />
                    </button>
                  ))}
                </div>
              ) : null
            )}
          </div>
        )}

        {collapsed && <div className="flex-1" />}

        {/* Bottom section */}
        <div className="border-t border-sidebar-border p-2 space-y-1">
          <button
            onClick={() => navigate("/mcps")}
            className={`flex items-center gap-2 w-full rounded-lg px-3 py-2 text-sm text-sidebar-foreground hover:bg-sidebar-accent transition-colors ${
              collapsed ? "justify-center" : ""
            }`}
          >
            <Plug size={collapsed ? 20 : 16} className="shrink-0" />
            {!collapsed && (
              <>
                <span>Explore MCPs</span>
                <span className="ml-auto text-[10px] px-1.5 py-0.5 rounded-full bg-primary/20 text-primary font-medium">
                  ALPHA
                </span>
              </>
            )}
          </button>
          <button
            onClick={() => navigate("/settings/my-mcps")}
            className={`flex items-center gap-2 w-full rounded-lg px-3 py-2 text-sm text-sidebar-foreground hover:bg-sidebar-accent transition-colors ${
              collapsed ? "justify-center" : ""
            }`}
          >
            <Settings size={collapsed ? 20 : 16} className="shrink-0" />
            {!collapsed && (
              <>
                <span>My MCPs</span>
                <span className="ml-auto text-[10px] px-1.5 py-0.5 rounded-full bg-primary/20 text-primary font-medium">
                  ALPHA
                </span>
              </>
            )}
          </button>
        </div>

        {/* Profile */}
        <div className="border-t border-sidebar-border p-3">
          <div className={`flex items-center ${collapsed ? "justify-center" : "gap-3"}`}>
            <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-semibold shrink-0">
              {currentUser.avatar}
            </div>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm text-sidebar-accent-foreground truncate">{currentUser.name}</p>
                <p className="text-[11px] text-muted-foreground truncate">{currentUser.org}</p>
              </div>
            )}
            {!collapsed && (
              <div className="flex items-center gap-1">
                <button onClick={toggleTheme} className="p-1 rounded hover:bg-sidebar-accent text-sidebar-foreground">
                  {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
                </button>
                <button className="p-1 rounded hover:bg-sidebar-accent text-sidebar-foreground">
                  <LogOut size={14} />
                </button>
              </div>
            )}
          </div>
          {collapsed && (
            <button
              onClick={() => setCollapsed(false)}
              className="mt-2 mx-auto flex p-1 rounded hover:bg-sidebar-accent text-sidebar-foreground"
            >
              <ChevronRight size={14} />
            </button>
          )}
        </div>
      </aside>

      {/* Main content */}
      <div
        className={`flex-1 transition-all duration-300 ${
          collapsed ? "lg:ml-12" : "lg:ml-[280px]"
        }`}
      >
        {/* Mobile top bar */}
        <div className="lg:hidden flex items-center h-14 px-4 border-b border-border">
          <button onClick={() => setMobileSidebarOpen(true)} className="p-2">
            <Menu size={20} />
          </button>
          <span className="ml-2 font-medium text-sm">Express</span>
        </div>
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
