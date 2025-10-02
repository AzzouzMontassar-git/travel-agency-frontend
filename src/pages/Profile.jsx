import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const API_GATEWAY_URL = process.env.REACT_APP_API_GATEWAY_URL;

const Profile = () => {
  const [user, setUser] = useState(null);
  const [editData, setEditData] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const isAuthenticated = localStorage.getItem("isAuthenticated");
    const userData = localStorage.getItem("user");

    if (!isAuthenticated || !userData) {
      navigate("/login");
      return;
    }

    const parsedUser = JSON.parse(userData);

    fetch(`${API_GATEWAY_URL}/AUTH-SERVICE/api/users/email/${parsedUser.email}`)
      .then((res) => {
        if (!res.ok) throw new Error("Impossible de charger le profil");
        return res.json();
      })
      .then((data) => {
        setUser(data);
        setEditData(data);
      })
      .catch((err) => {
        console.error(err);
        navigate("/login");
      });
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleSaveProfile = async () => {
    try {
      const response = await fetch(
        `${API_GATEWAY_URL}/AUTH-SERVICE/api/users/${user.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editData),
        }
      );

      if (!response.ok) throw new Error("Erreur lors de la mise à jour");

      const updatedUser = await response.json();
      setUser(updatedUser);
      setEditData(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));
      setIsEditing(false);
      alert("Profil mis à jour avec succès !");
    } catch (err) {
      alert(err.message);
    }
  };

  if (!user) {
    return (
      <p className="text-center mt-10 text-gray-600 text-lg">
        Chargement du profil...
      </p>
    );
  }

  const initials = `${user.prenom?.[0] || ""}${user.nom?.[0] || ""}`.toUpperCase();

  return (
    <motion.div
      className="max-w-2xl mx-auto mt-12 px-4"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="p-6 shadow-xl rounded-2xl bg-white">
        {/* Header avatar + title */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-24 h-24 rounded-full bg-blue-500 flex items-center justify-center text-white text-3xl font-bold shadow-md">
            {initials}
          </div>
          <h1 className="text-3xl font-semibold mt-4">
            {user.prenom} {user.nom}
          </h1>
          <p className="text-gray-500">{user.role}</p>
        </div>

        {/* Infos utilisateur */}
        <div className="space-y-5">
          {isEditing ? (
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block mb-1 font-medium">Nom</label>
                <input
                  className="w-full p-2 border rounded-lg"
                  value={editData.nom}
                  onChange={(e) =>
                    setEditData({ ...editData, nom: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block mb-1 font-medium">Prénom</label>
                <input
                  className="w-full p-2 border rounded-lg"
                  value={editData.prenom}
                  onChange={(e) =>
                    setEditData({ ...editData, prenom: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block mb-1 font-medium">Email</label>
                <input
                  type="email"
                  className="w-full p-2 border rounded-lg"
                  value={editData.email}
                  onChange={(e) =>
                    setEditData({ ...editData, email: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block mb-1 font-medium">Téléphone</label>
                <input
                  className="w-full p-2 border rounded-lg"
                  value={editData.numeroTelephone || ""}
                  onChange={(e) =>
                    setEditData({ ...editData, numeroTelephone: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block mb-1 font-medium">Adresse</label>
                <input
                  className="w-full p-2 border rounded-lg"
                  value={editData.adresse || ""}
                  onChange={(e) =>
                    setEditData({ ...editData, adresse: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block mb-1 font-medium">Date de naissance</label>
                <input
                  type="date"
                  className="w-full p-2 border rounded-lg"
                  value={editData.dateDeNaissance || ""}
                  onChange={(e) =>
                    setEditData({ ...editData, dateDeNaissance: e.target.value })
                  }
                />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700">
              <p><strong>Nom :</strong> {user.nom}</p>
              <p><strong>Prénom :</strong> {user.prenom}</p>
              <p><strong>Email :</strong> {user.email}</p>
              <p><strong>Téléphone :</strong> {user.numeroTelephone || "—"}</p>
              <p><strong>Adresse :</strong> {user.adresse || "—"}</p>
              <p><strong>Date de naissance :</strong> {user.dateDeNaissance || "—"}</p>
            </div>
          )}
        </div>

        {/* Boutons */}
        <div className="flex justify-center space-x-4 mt-8">
          {isEditing ? (
            <>
              <button
                onClick={handleSaveProfile}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                Sauvegarder
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
              >
                Annuler
              </button>
            </>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Modifier mes infos
            </button>
          )}
        </div>

        {/* Déconnexion */}
        <div className="mt-10 flex justify-center">
          <button
            onClick={handleLogout}
            className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
          >
            Déconnexion
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default Profile;
