"use client";

import { useUser } from "@/context/user-context";
import { getToken, removeToken } from "@/utils/token";
import { MenuOutlined, UserOutlined } from "@ant-design/icons";
import { Avatar, Button, Drawer, Dropdown } from "antd";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export function Header() {
  const [openDrawer, setOpenDrawer] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);
  const { user, setUserContext } = useUser();
  const token = getToken();
  const isLoggedIn = !!token;
  const router = useRouter();
  const handleLogout = () => {
    removeToken();
    setUserContext(null);
    router.push("/login");
  };
  const menuItems = [
    {
      key: "username",
      label: <span className="font-bold">{user?.name}</span>,
    },
    {
      key: "logout",
      label: (
        <Button type="text" danger block onClick={handleLogout}>
          خروج
        </Button>
      ),
    },
  ];

  return (
    <header className="bg-primary text-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* عنوان سایت */}
        <h1 className="text-lg font-bold">
          <Link href="/">پیش‌بین</Link>
        </h1>

        {/* Desktop actions */}
        <div className="hidden md:flex items-center gap-3">
          {mounted &&
            (!isLoggedIn ? (
              <>
                <Link href={"/login"}>
                  <Button type="default">ورود</Button>
                </Link>
                <Link href={"/register"}>
                  <Button type="primary" variant="outlined">
                    ثبت‌نام
                  </Button>
                </Link>
              </>
            ) : (
              <Dropdown
                menu={{ items: menuItems }}
                placement="bottomRight"
                trigger={["click"]}
              >
                <Avatar
                  size="large"
                  icon={<UserOutlined />}
                  className="cursor-pointer"
                />
              </Dropdown>
            ))}
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          {mounted &&
            (!isLoggedIn ? (
              <>
                <Button
                  type="text"
                  variant="solid"
                  icon={
                    <MenuOutlined
                      className="text-white text-3xl"
                      style={{ fontSize: "19px", color: "#fff" }}
                    />
                  }
                  onClick={() => setOpenDrawer(true)}
                />
                <Drawer
                  title="منو"
                  placement="left"
                  onClose={() => setOpenDrawer(false)}
                  open={openDrawer}
                >
                  <div className="flex flex-col gap-3">
                    <Link href={"/login"}>
                      <Button block onClick={() => setOpenDrawer(false)}>
                        ورود
                      </Button>
                    </Link>
                    <Link href={"/register"}>
                      <Button
                        type="primary"
                        block
                        onClick={() => setOpenDrawer(false)}
                      >
                        ثبت‌نام
                      </Button>
                    </Link>
                  </div>
                </Drawer>
              </>
            ) : (
              <Dropdown
                menu={{ items: menuItems }}
                placement="bottomRight"
                trigger={["click"]}
              >
                <Avatar
                  size="large"
                  icon={<UserOutlined />}
                  className="cursor-pointer"
                />
              </Dropdown>
            ))}
        </div>
      </div>
    </header>
  );
}
