import React, { useState } from 'react';

function AdminParametres() {
  const [activeTab, setActiveTab] = useState('entreprise');
  const [settings, setSettings] = useState({
    entreprise: {
      nom: 'Tourist Travel Agency',
      adresse: '123 Rue de la Paix, 75001 Paris',
      telephone: '+33 1 23 45 67 89',
      email: 'contact@travelagency.com',
      siret: '12345678901234',
      description: 'Agence de voyage spécialisée dans les destinations exotiques'
    },
    siteWeb: {
      titre: 'Tourist Travel - Agence de Voyage',
      description: 'Découvrez les plus belles destinations du monde',
      motsCles: 'voyage, vacances, destination, réservation',
      logo: 'assets/img/logo.png',
      favicon: 'assets/img/favicon.ico',
      maintenanceMode: false
    },
    email: {
      smtp_host: 'smtp.gmail.com',
      smtp_port: '587',
      smtp_user: 'noreply@travelagency.com',
      smtp_password: '••••••••',
      from_name: 'Tourist Travel Agency',
      from_email: 'noreply@travelagency.com'
    },
    paiement: {
      stripe_public_key: 'pk_test_••••••••',
      stripe_secret_key: 'sk_test_••••••••',
      paypal_client_id: 'sb_••••••••',
      paypal_secret: 'sb_••••••••',
      devise: 'EUR',
      taux_commission: '5'
    },
    notifications: {
      email_reservation: true,
      email_confirmation: true,
      email_rappel: true,
      sms_reservation: false,
      sms_confirmation: true,
      push_notifications: true
    }
  });

  const handleInputChange = (section, field, value) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleSave = (section) => {
    // Sauvegarder les paramètres
    localStorage.setItem(`settings_${section}`, JSON.stringify(settings[section]));
    alert(`Paramètres ${section} sauvegardés avec succès !`);
  };

  const tabs = [
    { id: 'entreprise', label: 'Entreprise', icon: 'fa-building' },
    { id: 'siteWeb', label: 'Site Web', icon: 'fa-globe' },
    { id: 'email', label: 'Email', icon: 'fa-envelope' },
    { id: 'paiement', label: 'Paiement', icon: 'fa-credit-card' },
    { id: 'notifications', label: 'Notifications', icon: 'fa-bell' }
  ];

  return (
    <div className="container-fluid">
      <div className="d-sm-flex align-items-center justify-content-between mb-4">
        <h1 className="h3 mb-0 text-gray-800">Paramètres du Système</h1>
        <button 
          className="btn btn-success btn-sm"
          onClick={() => handleSave(activeTab)}
        >
          <i className="fa fa-save me-1"></i>
          Sauvegarder
        </button>
      </div>

      <div className="row">
        {/* Navigation des onglets */}
        <div className="col-md-3">
          <div className="card shadow">
            <div className="card-header py-3">
              <h6 className="m-0 font-weight-bold text-primary">Configuration</h6>
            </div>
            <div className="list-group list-group-flush">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  className={`list-group-item list-group-item-action d-flex align-items-center ${
                    activeTab === tab.id ? 'active' : ''
                  }`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <i className={`fa ${tab.icon} me-3`}></i>
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Contenu des onglets */}
        <div className="col-md-9">
          <div className="card shadow">
            <div className="card-header py-3">
              <h6 className="m-0 font-weight-bold text-primary">
                <i className={`fa ${tabs.find(t => t.id === activeTab)?.icon} me-2`}></i>
                {tabs.find(t => t.id === activeTab)?.label}
              </h6>
            </div>
            <div className="card-body">
              
              {/* Onglet Entreprise */}
              {activeTab === 'entreprise' && (
                <div>
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label className="form-label">Nom de l'entreprise</label>
                      <input
                        type="text"
                        className="form-control"
                        value={settings.entreprise.nom}
                        onChange={(e) => handleInputChange('entreprise', 'nom', e.target.value)}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">SIRET</label>
                      <input
                        type="text"
                        className="form-control"
                        value={settings.entreprise.siret}
                        onChange={(e) => handleInputChange('entreprise', 'siret', e.target.value)}
                      />
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <label className="form-label">Adresse</label>
                    <textarea
                      className="form-control"
                      rows="2"
                      value={settings.entreprise.adresse}
                      onChange={(e) => handleInputChange('entreprise', 'adresse', e.target.value)}
                    ></textarea>
                  </div>
                  
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label className="form-label">Téléphone</label>
                      <input
                        type="tel"
                        className="form-control"
                        value={settings.entreprise.telephone}
                        onChange={(e) => handleInputChange('entreprise', 'telephone', e.target.value)}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Email de contact</label>
                      <input
                        type="email"
                        className="form-control"
                        value={settings.entreprise.email}
                        onChange={(e) => handleInputChange('entreprise', 'email', e.target.value)}
                      />
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea
                      className="form-control"
                      rows="3"
                      value={settings.entreprise.description}
                      onChange={(e) => handleInputChange('entreprise', 'description', e.target.value)}
                    ></textarea>
                  </div>
                </div>
              )}

              {/* Onglet Site Web */}
              {activeTab === 'siteWeb' && (
                <div>
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label className="form-label">Titre du site</label>
                      <input
                        type="text"
                        className="form-control"
                        value={settings.siteWeb.titre}
                        onChange={(e) => handleInputChange('siteWeb', 'titre', e.target.value)}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Logo du site</label>
                      <input
                        type="text"
                        className="form-control"
                        value={settings.siteWeb.logo}
                        onChange={(e) => handleInputChange('siteWeb', 'logo', e.target.value)}
                        placeholder="assets/img/logo.png"
                      />
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <label className="form-label">Description META</label>
                    <textarea
                      className="form-control"
                      rows="2"
                      value={settings.siteWeb.description}
                      onChange={(e) => handleInputChange('siteWeb', 'description', e.target.value)}
                    ></textarea>
                  </div>
                  
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label className="form-label">Mots-clés META</label>
                      <input
                        type="text"
                        className="form-control"
                        value={settings.siteWeb.motsCles}
                        onChange={(e) => handleInputChange('siteWeb', 'motsCles', e.target.value)}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Favicon</label>
                      <input
                        type="text"
                        className="form-control"
                        value={settings.siteWeb.favicon}
                        onChange={(e) => handleInputChange('siteWeb', 'favicon', e.target.value)}
                        placeholder="assets/img/favicon.ico"
                      />
                    </div>
                  </div>
                  
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={settings.siteWeb.maintenanceMode}
                      onChange={(e) => handleInputChange('siteWeb', 'maintenanceMode', e.target.checked)}
                    />
                    <label className="form-check-label">
                      Mode maintenance
                    </label>
                  </div>
                </div>
              )}

              {/* Onglet Email */}
              {activeTab === 'email' && (
                <div>
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label className="form-label">Serveur SMTP</label>
                      <input
                        type="text"
                        className="form-control"
                        value={settings.email.smtp_host}
                        onChange={(e) => handleInputChange('email', 'smtp_host', e.target.value)}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Port SMTP</label>
                      <input
                        type="number"
                        className="form-control"
                        value={settings.email.smtp_port}
                        onChange={(e) => handleInputChange('email', 'smtp_port', e.target.value)}
                      />
                    </div>
                  </div>
                  
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label className="form-label">Utilisateur SMTP</label>
                      <input
                        type="email"
                        className="form-control"
                        value={settings.email.smtp_user}
                        onChange={(e) => handleInputChange('email', 'smtp_user', e.target.value)}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Mot de passe SMTP</label>
                      <input
                        type="password"
                        className="form-control"
                        value={settings.email.smtp_password}
                        onChange={(e) => handleInputChange('email', 'smtp_password', e.target.value)}
                      />
                    </div>
                  </div>
                  
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label className="form-label">Nom de l'expéditeur</label>
                      <input
                        type="text"
                        className="form-control"
                        value={settings.email.from_name}
                        onChange={(e) => handleInputChange('email', 'from_name', e.target.value)}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Email de l'expéditeur</label>
                      <input
                        type="email"
                        className="form-control"
                        value={settings.email.from_email}
                        onChange={(e) => handleInputChange('email', 'from_email', e.target.value)}
                      />
                    </div>
                  </div>
                  
                  <div className="alert alert-info">
                    <i className="fa fa-info-circle me-2"></i>
                    Ces paramètres sont utilisés pour l'envoi des emails de confirmation de réservation.
                  </div>
                </div>
              )}

              {/* Onglet Paiement */}
              {activeTab === 'paiement' && (
                <div>
                  <h6 className="border-bottom pb-2 mb-3">Configuration Stripe</h6>
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label className="form-label">Clé publique Stripe</label>
                      <input
                        type="text"
                        className="form-control"
                        value={settings.paiement.stripe_public_key}
                        onChange={(e) => handleInputChange('paiement', 'stripe_public_key', e.target.value)}
                        placeholder="pk_test_..."
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Clé secrète Stripe</label>
                      <input
                        type="password"
                        className="form-control"
                        value={settings.paiement.stripe_secret_key}
                        onChange={(e) => handleInputChange('paiement', 'stripe_secret_key', e.target.value)}
                        placeholder="sk_test_..."
                      />
                    </div>
                  </div>
                  
                  <h6 className="border-bottom pb-2 mb-3 mt-4">Configuration PayPal</h6>
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label className="form-label">Client ID PayPal</label>
                      <input
                        type="text"
                        className="form-control"
                        value={settings.paiement.paypal_client_id}
                        onChange={(e) => handleInputChange('paiement', 'paypal_client_id', e.target.value)}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Secret PayPal</label>
                      <input
                        type="password"
                        className="form-control"
                        value={settings.paiement.paypal_secret}
                        onChange={(e) => handleInputChange('paiement', 'paypal_secret', e.target.value)}
                      />
                    </div>
                  </div>
                  
                  <h6 className="border-bottom pb-2 mb-3 mt-4">Paramètres généraux</h6>
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label className="form-label">Devise par défaut</label>
                      <select
                        className="form-control"
                        value={settings.paiement.devise}
                        onChange={(e) => handleInputChange('paiement', 'devise', e.target.value)}
                      >
                        <option value="EUR">Euro (EUR)</option>
                        <option value="USD">Dollar US (USD)</option>
                        <option value="GBP">Livre Sterling (GBP)</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Taux de commission (%)</label>
                      <input
                        type="number"
                        className="form-control"
                        value={settings.paiement.taux_commission}
                        onChange={(e) => handleInputChange('paiement', 'taux_commission', e.target.value)}
                        min="0"
                        max="100"
                        step="0.1"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Onglet Notifications */}
              {activeTab === 'notifications' && (
                <div>
                  <h6 className="border-bottom pb-2 mb-3">Notifications Email</h6>
                  <div className="form-check mb-2">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={settings.notifications.email_reservation}
                      onChange={(e) => handleInputChange('notifications', 'email_reservation', e.target.checked)}
                    />
                    <label className="form-check-label">
                      Email de nouvelle réservation
                    </label>
                  </div>
                  
                  <div className="form-check mb-2">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={settings.notifications.email_confirmation}
                      onChange={(e) => handleInputChange('notifications', 'email_confirmation', e.target.checked)}
                    />
                    <label className="form-check-label">
                      Email de confirmation de réservation
                    </label>
                  </div>
                  
                  <div className="form-check mb-4">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={settings.notifications.email_rappel}
                      onChange={(e) => handleInputChange('notifications', 'email_rappel', e.target.checked)}
                    />
                    <label className="form-check-label">
                      Email de rappel avant voyage
                    </label>
                  </div>
                  
                  <h6 className="border-bottom pb-2 mb-3">Notifications SMS</h6>
                  <div className="form-check mb-2">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={settings.notifications.sms_reservation}
                      onChange={(e) => handleInputChange('notifications', 'sms_reservation', e.target.checked)}
                    />
                    <label className="form-check-label">
                      SMS de nouvelle réservation
                    </label>
                  </div>
                  
                  <div className="form-check mb-4">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={settings.notifications.sms_confirmation}
                      onChange={(e) => handleInputChange('notifications', 'sms_confirmation', e.target.checked)}
                    />
                    <label className="form-check-label">
                      SMS de confirmation de réservation
                    </label>
                  </div>
                  
                  <h6 className="border-bottom pb-2 mb-3">Notifications Push</h6>
                  <div className="form-check mb-2">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={settings.notifications.push_notifications}
                      onChange={(e) => handleInputChange('notifications', 'push_notifications', e.target.checked)}
                    />
                    <label className="form-check-label">
                      Activer les notifications push
                    </label>
                  </div>
                  
                  <div className="alert alert-warning mt-4">
                    <i className="fa fa-exclamation-triangle me-2"></i>
                    Les notifications SMS nécessitent une configuration API supplémentaire.
                  </div>
                </div>
              )}
              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminParametres;
