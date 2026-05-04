import React from 'react';
// TODO: Replace with the actual path to the logo asset
const opratorLogo = "/oprato-logo.png";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Badge } from "./ui/badge";
import {
  Search,
  Bell,
  User,
  ChevronDown,
  Globe,
  Settings,
  LogOut,
  UserCircle,
  Shield,
} from "lucide-react";
import { PageType } from "../App";
import { useLanguage } from "./LanguageContext";

interface HeaderProps {
  onNavigate: (page: PageType) => void;
}

export function Header({ onNavigate }: HeaderProps) {
  const { language, setLanguage, isRTL, t } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ar" : "en");
  };

  const handleUserMenuAction = (action: string) => {
    switch (action) {
      case "profile":
        onNavigate("profile");
        break;
      case "settings":
        onNavigate("settings");
        break;
      case "logout":
        // Handle logout logic
        console.log("Logging out...");
        // You could add a confirmation dialog here
        if (
          confirm(
            isRTL
              ? "هل أنت متأكد من تسجيل الخروج؟"
              : "Are you sure you want to logout?",
          )
        ) {
          // Implement logout logic here
          window.location.reload(); // Simple logout for demo
        }
        break;
      default:
        break;
    }
  };

  const handleNotificationClick = () => {
    onNavigate("notifications");
  };

  // Mock notification count - in a real app, this would come from your state management
  const unreadNotificationCount = 3;

  return (
    <header
      className={`border-b border-border bg-background px-6 py-4 ${isRTL ? "rtl:flex-row-reverse" : ""}`}
    >
      <div
        className={`flex items-center justify-between ${isRTL ? "rtl:flex-row-reverse" : ""}`}
      >
        {/* Logo */}
        <div
          className={`flex items-center ${isRTL ? "rtl:space-x-reverse space-x-4" : "space-x-4"}`}
        >
          <img
            src={opratorLogo}
            alt="Oprato"
            className="h-[100px] w-[100px] cursor-pointer"
            onClick={() => onNavigate("dashboard")}
          />
        </div>

        {/* Right Section */}
        <div
          className={`flex items-center ${isRTL ? "rtl:space-x-reverse space-x-4" : "space-x-4"}`}
        >
          {/* Language Toggle */}
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleLanguage}
            className={`flex items-center ${isRTL ? "rtl:space-x-reverse space-x-2" : "space-x-2"}`}
          >
            <Globe className="h-4 w-4" />
            <span className="text-sm font-medium">
              {language === "en" ? "EN" : "AR"}
            </span>
            <span className="text-xs text-muted-foreground">
              |
            </span>
            <span className="text-xs text-muted-foreground">
              {language === "en" ? "عربي" : "English"}
            </span>
          </Button>

          {/* Search */}
          <div className="relative hidden md:block">
            <Search
              className={`absolute top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground ${
                isRTL ? "right-3" : "left-3"
              }`}
            />
            <input
              type="text"
              placeholder={t("common.search")}
              className={`w-64 px-10 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring ${
                isRTL
                  ? "pr-10 pl-4 text-right"
                  : "pl-10 pr-4 text-left"
              }`}
              dir={isRTL ? "rtl" : "ltr"}
            />
          </div>

          {/* Quick Actions */}
          <div
            className={`flex items-center ${isRTL ? "rtl:space-x-reverse space-x-2" : "space-x-2"}`}
          >
            <Button
              variant="outline"
              size="sm"
              onClick={() => onNavigate("create-manual")}
            >
              <span className="hidden sm:inline">
                {t("nav.newManual")}
              </span>
              <span className="sm:hidden">+</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onNavigate("ai-assistant")}
            >
              <span className="hidden sm:inline">
                {t("nav.generateSOP")}
              </span>
              <span className="sm:hidden">AI</span>
            </Button>
          </div>

          {/* Notifications */}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleNotificationClick}
            className="relative"
          >
            <Bell className="h-4 w-4" />
            {unreadNotificationCount > 0 && (
              <Badge
                variant="destructive"
                className={`absolute -top-1 ${isRTL ? "-left-1" : "-right-1"} h-5 w-5 flex items-center justify-center p-0 text-xs`}
              >
                {unreadNotificationCount > 9
                  ? "9+"
                  : unreadNotificationCount}
              </Badge>
            )}
            <span className="sr-only">
              {isRTL ? "الإشعارات" : "Notifications"}
            </span>
          </Button>

          {/* API Test Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigate("api-test")}
            className="bg-purple-600 text-white hover:bg-purple-700"
          >
            🔧 API Test
          </Button>

          {/* Improved Dashboard Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigate("improved-dashboard")}
            className="bg-green-600 text-white hover:bg-green-700"
          >
            ✨ Improved UI
          </Button>

          {/* Fixed Layout Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigate("fixed-layout")}
            className="bg-orange-600 text-white hover:bg-orange-700"
          >
            🔧 Fixed Layout
          </Button>

          {/* User Menu */}
          <DropdownMenu dir={isRTL ? "rtl" : "ltr"}>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className={`flex items-center ${isRTL ? "rtl:space-x-reverse space-x-2" : "space-x-2"}`}
              >
                <User className="h-4 w-4" />
                <span className="hidden md:inline text-sm">
                  {isRTL ? "سارة" : "Sarah"}
                </span>
                <ChevronDown className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className="w-56"
              align={isRTL ? "start" : "end"}
              side="bottom"
            >
              <DropdownMenuLabel
                className={isRTL ? "text-right" : "text-left"}
              >
                <div
                  className={`flex items-center ${isRTL ? "rtl:space-x-reverse space-x-2" : "space-x-2"}`}
                >
                  <User className="h-4 w-4" />
                  <div
                    className={
                      isRTL ? "text-right" : "text-left"
                    }
                  >
                    <p className="text-sm font-medium">
                      {isRTL ? "سارة الأحمد" : "Sarah Ahmed"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {isRTL
                        ? "مديرة العمليات"
                        : "Operations Manager"}
                    </p>
                  </div>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => handleUserMenuAction("profile")}
                className={`cursor-pointer ${isRTL ? "rtl:flex-row-reverse" : ""}`}
              >
                <UserCircle
                  className={`h-4 w-4 ${isRTL ? "ml-2" : "mr-2"}`}
                />
                <span>
                  {isRTL ? "الملف الشخصي" : "Profile"}
                </span>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleUserMenuAction("settings")}
                className={`cursor-pointer ${isRTL ? "rtl:flex-row-reverse" : ""}`}
              >
                <Settings
                  className={`h-4 w-4 ${isRTL ? "ml-2" : "mr-2"}`}
                />
                <span>{t("settings.title")}</span>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onNavigate("users")}
                className={`cursor-pointer ${isRTL ? "rtl:flex-row-reverse" : ""}`}
              >
                <Shield
                  className={`h-4 w-4 ${isRTL ? "ml-2" : "mr-2"}`}
                />
                <span>
                  {isRTL
                    ? "إدارة المستخدمين"
                    : "User Management"}
                </span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => handleUserMenuAction("logout")}
                className={`cursor-pointer text-red-600 focus:text-red-600 ${isRTL ? "rtl:flex-row-reverse" : ""}`}
              >
                <LogOut
                  className={`h-4 w-4 ${isRTL ? "ml-2" : "mr-2"}`}
                />
                <span>{isRTL ? "تسجيل الخروج" : "Logout"}</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}