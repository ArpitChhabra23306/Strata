import { createClient } from "@/lib/client";
import type { User } from "@supabase/supabase-js";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { BACKEND_URL } from "@/lib/config";
import axios from "axios";

const supabase = createClient();

export default function Dashboard() {
    const [user, setUser] = useState<User | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        async function getInfo() {
            const { data, error } = await supabase.auth.getUser();
            if (data.user) {
                setUser(data.user);
            }
        }
        getInfo();
    }, []);

    useEffect(() => {
        async function getExistingConversations() {
            if (!user) return;

            const { data: { session } } = await supabase.auth.getSession();
            const jwt = session?.access_token;

            if (!jwt) return;

            try {
                const response = await axios.get(`${BACKEND_URL}/conversations`, {
                    headers: {
                        Authorization: jwt
                    }
                });
                console.log(response.data);
            } catch (err: any) {
                console.error("Error:", err.response?.data || err.message);
            }
        }

        getExistingConversations();
    }, [user]);

    return (
        <div>
            {!user && <button onClick={() => navigate("/auth")}>Login</button>}
            {user && <div> 
                {user?.email}
                <button onClick={() => {
                    supabase.auth.signOut();
                    setUser(null);
                }}>Logout</button>
            </div>}
        </div>
    );
}
