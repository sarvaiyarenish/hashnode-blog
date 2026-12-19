import { useState } from "react";
import api from "../api/axios";
import useAuth from "../hooks/useAuth";
import ErrorMessage from "../components/ErrorMessage";

export default function ProfileSettings() {
  const { user, setUser } = useAuth();
  const [name, setName] = useState(user.name);
  const [bio, setBio] = useState(user.bio || "");
  const [avatarUrl, setAvatarUrl] = useState(user.avatarUrl || "");
  const [profileMsg, setProfileMsg] = useState({ type: "", text: "" });

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [pwMsg, setPwMsg] = useState({ type: "", text: "" });

  const saveProfile = async (e) => {
    e.preventDefault();
    setProfileMsg({ type: "", text: "" });
    try {
      const { data } = await api.put("/users/me", { name, bio, avatarUrl });
      setUser(data.user); // keeps the navbar name in sync
      setProfileMsg({ type: "ok", text: "Profile updated" });
    } catch (err) {
      setProfileMsg({
        type: "err",
        text: err.response?.data?.message || "Update failed",
      });
    }
  };

  const savePassword = async (e) => {
    e.preventDefault();
    setPwMsg({ type: "", text: "" });
    try {
      await api.put("/users/me/password", { currentPassword, newPassword });
      setCurrentPassword("");
      setNewPassword("");
      setPwMsg({ type: "ok", text: "Password changed" });
    } catch (err) {
      setPwMsg({
        type: "err",
        text: err.response?.data?.message || "Could not change password",
      });
    }
  };

  return (
    <div className="container">
      <h1>Settings</h1>

      <form className="panel" onSubmit={saveProfile}>
        <h2>Profile</h2>
        {profileMsg.type === "err" && (
          <ErrorMessage message={profileMsg.text} />
        )}
        {profileMsg.type === "ok" && (
          <div className="ok-box">{profileMsg.text}</div>
        )}
        <label>
          Name
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>
        <label>
          Bio (max 200 characters)
          <textarea
            rows="3"
            maxLength={200}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />
        </label>
        <label>
          Avatar URL
          <input
            value={avatarUrl}
            onChange={(e) => setAvatarUrl(e.target.value)}
            placeholder="https://..."
          />
        </label>
        <button className="btn" type="submit">
          Save profile
        </button>
      </form>

      <form className="panel" onSubmit={savePassword}>
        <h2>Change password</h2>
        {pwMsg.type === "err" && <ErrorMessage message={pwMsg.text} />}
        {pwMsg.type === "ok" && <div className="ok-box">{pwMsg.text}</div>}
        <label>
          Current password
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            required
          />
        </label>
        <label>
          New password
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
            minLength={6}
          />
        </label>
        <button className="btn" type="submit">
          Change password
        </button>
      </form>
    </div>
  );
}
