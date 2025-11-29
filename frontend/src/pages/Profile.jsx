import "./Profile.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { apiGetProfile, updateProfile, changePassword } from "../api";

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
  });

  const [passwordData, setPasswordData] = useState({
    old_password: "",
    new_password: "",
    confirm_password: "",
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const data = await apiGetProfile();
      setProfile(data);
      setFormData({
        first_name: data.first_name || "",
        last_name: data.last_name || "",
        email: data.email || "",
      });
      setLoading(false);
    } catch (error) {
      console.error("Error cargando perfil:", error);
      setError("Error al cargar el perfil");
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePasswordChange = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSaveProfile = async () => {
    try {
      setError("");
      setSuccess("");
      await updateProfile(formData);
      setSuccess("Perfil actualizado exitosamente");
      setEditing(false);
      await loadProfile();
      setTimeout(() => setSuccess(""), 3000);
    } catch (error) {
      setError(error.error || error.message || "Error al actualizar el perfil");
    }
  };

  const handleChangePassword = async () => {
    if (passwordData.new_password !== passwordData.confirm_password) {
      setError("Las contraseñas no coinciden");
      return;
    }

    if (passwordData.new_password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    try {
      setError("");
      setSuccess("");
      await changePassword(passwordData.old_password, passwordData.new_password);
      setSuccess("Contraseña cambiada exitosamente");
      setChangingPassword(false);
      setPasswordData({
        old_password: "",
        new_password: "",
        confirm_password: "",
      });
      setTimeout(() => setSuccess(""), 3000);
    } catch (error) {
      setError(error.error || error.message || "Error al cambiar la contraseña");
    }
  };

  if (loading) {
    return (
      <div className="profile-container">
        <div className="loading">Cargando perfil...</div>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <button className="back-to-home-btn" onClick={() => navigate("/")}>
        ← Volver a Inicio
      </button>

      <div className="profile-header">
        <h1>Mi Perfil</h1>
        <p>Gestiona tu información personal</p>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <div className="profile-content">
        {/* Información del Perfil */}
        <div className="profile-section">
          <div className="section-header">
            <h2>Información Personal</h2>
            {!editing && (
              <button className="edit-btn" onClick={() => setEditing(true)}>
                ✏️ Editar
              </button>
            )}
          </div>

          {editing ? (
            <div className="profile-form">
              <div className="form-group">
                <label>Usuario</label>
                <input type="text" value={profile.username} disabled />
              </div>

              <div className="form-group">
                <label>Nombre</label>
                <input
                  type="text"
                  name="first_name"
                  value={formData.first_name}
                  onChange={handleInputChange}
                  placeholder="Tu nombre"
                />
              </div>

              <div className="form-group">
                <label>Apellido</label>
                <input
                  type="text"
                  name="last_name"
                  value={formData.last_name}
                  onChange={handleInputChange}
                  placeholder="Tu apellido"
                />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="tu@email.com"
                />
              </div>

              <div className="form-actions">
                <button className="save-btn" onClick={handleSaveProfile}>
                  💾 Guardar Cambios
                </button>
                <button
                  className="cancel-btn"
                  onClick={() => {
                    setEditing(false);
                    setFormData({
                      first_name: profile.first_name || "",
                      last_name: profile.last_name || "",
                      email: profile.email || "",
                    });
                  }}
                >
                  Cancelar
                </button>
              </div>
            </div>
          ) : (
            <div className="profile-info">
              <div className="info-item">
                <span className="info-label">Usuario:</span>
                <span className="info-value">{profile.username}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Nombre:</span>
                <span className="info-value">
                  {profile.first_name || "No especificado"}
                </span>
              </div>
              <div className="info-item">
                <span className="info-label">Apellido:</span>
                <span className="info-value">
                  {profile.last_name || "No especificado"}
                </span>
              </div>
              <div className="info-item">
                <span className="info-label">Email:</span>
                <span className="info-value">{profile.email}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Miembro desde:</span>
                <span className="info-value">
                  {new Date(profile.date_joined).toLocaleDateString("es-PE")}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Cambiar Contraseña */}
        <div className="profile-section">
          <div className="section-header">
            <h2>Seguridad</h2>
            {!changingPassword && (
              <button
                className="edit-btn"
                onClick={() => setChangingPassword(true)}
              >
                🔒 Cambiar Contraseña
              </button>
            )}
          </div>

          {changingPassword ? (
            <div className="profile-form">
              <div className="form-group">
                <label>Contraseña Actual</label>
                <input
                  type="password"
                  name="old_password"
                  value={passwordData.old_password}
                  onChange={handlePasswordChange}
                  placeholder="Ingresa tu contraseña actual"
                />
              </div>

              <div className="form-group">
                <label>Nueva Contraseña</label>
                <input
                  type="password"
                  name="new_password"
                  value={passwordData.new_password}
                  onChange={handlePasswordChange}
                  placeholder="Mínimo 6 caracteres"
                />
              </div>

              <div className="form-group">
                <label>Confirmar Nueva Contraseña</label>
                <input
                  type="password"
                  name="confirm_password"
                  value={passwordData.confirm_password}
                  onChange={handlePasswordChange}
                  placeholder="Confirma tu nueva contraseña"
                />
              </div>

              <div className="form-actions">
                <button className="save-btn" onClick={handleChangePassword}>
                  🔒 Cambiar Contraseña
                </button>
                <button
                  className="cancel-btn"
                  onClick={() => {
                    setChangingPassword(false);
                    setPasswordData({
                      old_password: "",
                      new_password: "",
                      confirm_password: "",
                    });
                  }}
                >
                  Cancelar
                </button>
              </div>
            </div>
          ) : (
            <div className="profile-info">
              <p className="security-info">
                🔒 Tu contraseña está protegida. Haz clic en "Cambiar Contraseña"
                para actualizarla.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

