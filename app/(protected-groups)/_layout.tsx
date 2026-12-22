import ProtectedHeader from '@/components/ui/shared/protected-header'
import AuthorContextProvider from '@/context/author-context'
import BookContextProvider from '@/context/book-context'
import LoggedUserContext from '@/context/logged-user-context'
import VendorContextProvider from '@/context/vendor-context'
import { Ionicons } from '@expo/vector-icons'
import { Tabs, usePathname } from 'expo-router'

const ProtectedGroupLayout = () => {
    const cartCount = true ? 10 : undefined
    const pathname = usePathname();

    return (
        <LoggedUserContext>
            <VendorContextProvider>
                <AuthorContextProvider>
                    <BookContextProvider>
                        <Tabs
                            screenOptions={{
                                tabBarStyle: {
                                    backgroundColor: "#fff",
                                    paddingTop: 10,
                                    height: 90,
                                    display: pathname === "/search-screen" ? "none" : "flex"
                                },
                                tabBarActiveTintColor: "#54408C",
                                tabBarInactiveTintColor: "#A6A6A6",
                                headerShown: true,
                                header: ({ options }) => (
                                    <ProtectedHeader
                                        showSearchLeft={options.title === "Home"}
                                        showBackLeft={options.title !== "Home"}
                                        centerTitle={options.title ?? 'Bazar Book Store'}
                                        showNotficationRight={options.title === "Home"}
                                        showSearchRight={options.title !== "Home"}
                                    />
                                )
                            }}
                        >
                            <Tabs.Screen
                                name="home-screen"
                                options={{
                                    title: "Home",
                                    tabBarIcon: ({ focused }) => (
                                        <Ionicons
                                            size={24}
                                            name={"home-sharp"}
                                            color={focused ? "#54408C" : "#A6A6A6"}
                                        />
                                    )
                                }}
                            />
                            <Tabs.Screen
                                name="categories"
                                options={{
                                    title: "Category",
                                    tabBarIcon: ({ focused }) => (
                                        <Ionicons
                                            size={24}
                                            name={"file-tray-stacked"}
                                            color={focused ? "#54408C" : "#A6A6A6"}
                                        />
                                    )
                                }}
                            />
                            <Tabs.Screen
                                name="cart"
                                options={{
                                    title: "Cart",
                                    tabBarBadge: cartCount,
                                    tabBarBadgeStyle: {
                                        backgroundColor: "#EF5A56",
                                        color: "#fff",
                                        fontSize: 11,
                                    },
                                    tabBarIcon: ({ focused }) => (
                                        <Ionicons
                                            size={24}
                                            name={"cart"}
                                            color={focused ? "#54408C" : "#A6A6A6"}
                                        />
                                    )
                                }}
                            />
                            <Tabs.Screen
                                name="profile"
                                options={{
                                    title: "Profile",
                                    tabBarIcon: ({ focused }) => (
                                        <Ionicons
                                            size={24}
                                            name={"person"}
                                            color={focused ? "#54408C" : "#A6A6A6"}
                                        />
                                    )
                                }}
                            />
                            <Tabs.Screen
                                name='vendors'
                                options={{
                                    href: null,
                                    title: "Vendors"
                                }}
                            />
                            <Tabs.Screen
                                name='notfication'
                                options={{
                                    href: null,
                                    title: "Nofication"
                                }}
                            />
                            <Tabs.Screen
                                name='authors'
                                options={{
                                    href: null,
                                    title: "Authors"
                                }}
                            />
                            <Tabs.Screen
                                name='authors/[id]'
                                options={{
                                    href: null,
                                    title: "Authors"
                                }}
                            />
                            <Tabs.Screen
                                name='search-screen'
                                options={{
                                    href: null,
                                    title: "Search"
                                }}
                            />
                        </Tabs>
                    </BookContextProvider>
                </AuthorContextProvider>
            </VendorContextProvider>
        </LoggedUserContext>
    )
}

export default ProtectedGroupLayout
