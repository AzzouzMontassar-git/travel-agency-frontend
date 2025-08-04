import React, { useState, useEffect } from 'react';

function AdminParametres() {
  const [activeTab, setActiveTab] = useState('entreprise');
  const [isModified, setIsModified] = useState(false);
  const [message, setMessage] = useState('');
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

  useEffect(() => {
    // Charger les paramètres depuis localStorage
    const savedSettings = localStorage.getItem('admin_settings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  const handleInputChange = (section, field, value) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
    setIsModified(true);
  };

  const handleSave = () => {
    localStorage.setItem('admin_settings', JSON.stringify(settings));
    setIsModified(false);
    setMessage('Paramètres sauvegardés avec succès !');
    setTimeout(() => setMessage(''), 3000);
  };

  const saveSettings = handleSave; // Alias pour le bouton global

  const handleReset = () => {
    if (window.confirm('Êtes-vous sûr de vouloir réinitialiser tous les paramètres ?')) {
      localStorage.removeItem('admin_settings');
      window.location.reload();
    }
  };

  const tabs = [
    { id: 'entreprise', label: 'Entreprise', icon: 'fa-building' },
    { id: 'siteWeb', label: 'Site Web', icon: 'fa-globe' },
    { id: 'email', label: 'Email', icon: 'fa-envelope' },
    { id: 'paiement', label: 'Paiement', icon: 'fa-credit-card' },
    { id: 'notifications', label: 'Notifications', icon: 'fa-bell' }
  ];

  return (
    <div className="container-fluid admin-parametres">
      {/* Header Section */}
      <div className="d-sm-flex align-items-center justify-content-between mb-4">
        <div>
          <h1 className="h3 mb-0 text-gray-800 fw-bold">
            <i className="fa fa-cogs me-3 text-primary"></i>
            Paramètres du Système
          </h1>
          <p className="mb-0 text-muted">Configuration générale de l'application</p>
        </div>
        <div className="d-flex gap-2">
          {isModified && (
            <button 
              className="btn btn-success btn-sm shadow-sm px-4 py-2 header-save-btn"
              onClick={handleSave}
            >
              <i className="fa fa-save me-2"></i>
              Sauvegarder
            </button>
          )}
          <button 
            className="btn btn-outline-secondary btn-sm shadow-sm px-4 py-2 header-reset-btn"
            onClick={handleReset}
          >
            <i className="fa fa-undo me-2"></i>
            Réinitialiser
          </button>
        </div>
      </div>

      {/* Alert si modifié */}
      {isModified && (
        <div className="alert shadow-sm mb-4 modification-alert">
          <i className="fa fa-exclamation-triangle me-2 text-warning"></i>
          <strong>Attention :</strong> Vous avez des modifications non sauvegardées. N'oubliez pas de cliquer sur "Sauvegarder".
        </div>
      )}

      <div className="row">
        {/* Navigation des onglets */}
        <div className="col-md-2">
          <div className="card shadow-lg mb-4 nav-main-card">
            <div className="card-header py-3">
              <h5 className="m-0 font-weight-bold text-white text-center main-header">
                <i className="fa fa-cogs me-2"></i>
                Configuration
              </h5>
            </div>
            <div className="list-group list-group-flush nav-list-group">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  className={`list-group-item list-group-item-action d-flex align-items-center nav-button ${
                    activeTab === tab.id ? 'active' : ''
                  }`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <i className={`fa ${tab.icon} me-2 ${activeTab === tab.id ? 'text-white' : 'text-light'}`}></i>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Contenu des onglets */}
        <div className="col-md-10">
          <div className="card shadow-lg main-content-card">
            <div className="card-header py-3">
              <h5 className="m-0 font-weight-bold text-white text-center main-header">
                <i className={`fa ${tabs.find(t => t.id === activeTab)?.icon} me-2`}></i>
                {tabs.find(t => t.id === activeTab)?.label}
              </h5>
            </div>
            <div className="card-body p-4">
              
              {/* Onglet Entreprise */}
              {activeTab === 'entreprise' && (
                <div>
                  <div className="section-title">
                    <h4>🏢 Informations Entreprise</h4>
                    <p>Ces informations apparaîtront sur vos documents officiels</p>
                  </div>

                  <div className="row mb-3">
                    <div className="col-md-6">
                      <div className="card config-card-blue">
                        <label className="form-label">
                          <i className="fa fa-building me-2"></i>
                          🏢 Nom de l'entreprise
                        </label>
                        <input
                          type="text"
                          className="form-control config-card-input"
                          value={settings.entreprise.nom}
                          onChange={(e) => handleInputChange('entreprise', 'nom', e.target.value)}
                          placeholder="Nom officiel de votre entreprise"
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="card config-card-purple">
                        <label className="form-label">
                          <i className="fa fa-id-card me-2"></i>
                          🆔 SIRET
                        </label>
                        <input
                          type="text"
                          className="form-control config-card-input"
                          value={settings.entreprise.siret}
                          onChange={(e) => handleInputChange('entreprise', 'siret', e.target.value)}
                          placeholder="Numéro SIRET de l'entreprise"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <label className="form-label font-weight-bold">
                      <i className="fa fa-map-marker-alt me-2 text-primary"></i>
                      Adresse complète
                    </label>
                    <textarea
                      className="form-control shadow-sm address-textarea"
                      rows="2"
                      value={settings.entreprise.adresse}
                      onChange={(e) => handleInputChange('entreprise', 'adresse', e.target.value)}
                      placeholder="Adresse complète de l'entreprise"
                    ></textarea>
                  </div>
                  
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label className="form-label font-weight-bold">
                        <i className="fa fa-phone me-2 text-primary"></i>
                        Téléphone
                      </label>
                      <input
                        type="tel"
                        className="form-control"
                        value={settings.entreprise.telephone}
                        onChange={(e) => handleInputChange('entreprise', 'telephone', e.target.value)}
                        placeholder="+33 1 23 45 67 89"
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label font-weight-bold">
                        <i className="fa fa-envelope me-2 text-primary"></i>
                        Email de contact
                      </label>
                      <input
                        type="email"
                        className="form-control"
                        value={settings.entreprise.email}
                        onChange={(e) => handleInputChange('entreprise', 'email', e.target.value)}
                        placeholder="contact@example.com"
                      />
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <label className="form-label font-weight-bold">
                      <i className="fa fa-file-alt me-2 text-primary"></i>
                      Description
                    </label>
                    <textarea
                      className="form-control"
                      rows="3"
                      value={settings.entreprise.description}
                      onChange={(e) => handleInputChange('entreprise', 'description', e.target.value)}
                      placeholder="Description de votre agence de voyage"
                    ></textarea>
                    <div className="text-muted small mt-1">Cette description apparaîtra sur la page À propos de votre site.</div>
                  </div>
                </div>
              )}

              {/* Onglet Site Web */}
              {activeTab === 'siteWeb' && (
                <div>
                  <div className="siteweb-header">
                    <h4>🌐 Configuration du Site Web</h4>
                    <p>Personnalisez l'apparence et les paramètres SEO de votre site</p>
                  </div>

                  <div className="row mb-3">
                    <div className="col-md-6">
                      <div className="card siteweb-card-blue">
                        <label className="form-label">
                          <i className="fa fa-tag me-2"></i>
                          🏷️ Titre du site
                        </label>
                        <input
                          type="text"
                          className="form-control siteweb-input"
                          value={settings.siteWeb.titre}
                          onChange={(e) => handleInputChange('siteWeb', 'titre', e.target.value)}
                          placeholder="Titre qui apparaît dans l'onglet du navigateur"
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="card siteweb-card-purple">
                        <label className="form-label">
                          <i className="fa fa-image me-2"></i>
                          🖼️ Logo du site
                        </label>
                        <input
                          type="text"
                          className="form-control siteweb-input"
                          value={settings.siteWeb.logo}
                          onChange={(e) => handleInputChange('siteWeb', 'logo', e.target.value)}
                          placeholder="assets/img/logo.png"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <div className="card siteweb-card-pink">
                      <label className="form-label">
                        <i className="fa fa-search me-2"></i>
                        🔍 Description META (SEO)
                      </label>
                      <textarea
                        className="form-control siteweb-textarea"
                        rows="2"
                        value={settings.siteWeb.description}
                        onChange={(e) => handleInputChange('siteWeb', 'description', e.target.value)}
                        placeholder="Description pour les moteurs de recherche"
                      ></textarea>
                      <div className="siteweb-help-text">💡 Recommandé : 150-160 caractères maximum pour un bon référencement.</div>
                    </div>
                  </div>
                  
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <div className="card siteweb-card-cyan">
                        <label className="form-label">
                          <i className="fa fa-hashtag me-2"></i>
                          🏷️ Mots-clés META
                        </label>
                        <input
                          type="text"
                          className="form-control siteweb-input"
                          value={settings.siteWeb.motsCles}
                          onChange={(e) => handleInputChange('siteWeb', 'motsCles', e.target.value)}
                          placeholder="voyage, vacances, destination..."
                        />
                        <div className="siteweb-help-text">💡 Séparez les mots-clés par des virgules.</div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="card siteweb-card-orange">
                        <label className="form-label">
                          <i className="fa fa-star me-2"></i>
                          ⭐ Favicon
                        </label>
                        <input
                          type="text"
                          className="form-control siteweb-input"
                          value={settings.siteWeb.favicon}
                          onChange={(e) => handleInputChange('siteWeb', 'favicon', e.target.value)}
                          placeholder="assets/img/favicon.ico"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="row">
                    <div className="col-12">
                      <div className="card siteweb-card-gradient">
                        <h6>
                          <i className="fa fa-cog me-2"></i>
                          ⚙️ Options avancées
                        </h6>
                        <div className="form-check siteweb-maintenance-check">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            checked={settings.siteWeb.maintenanceMode}
                            onChange={(e) => handleInputChange('siteWeb', 'maintenanceMode', e.target.checked)}
                          />
                          <label className="form-check-label">
                            🔧 Mode maintenance
                          </label>
                          <div className="siteweb-maintenance-help">Active une page de maintenance visible par tous les visiteurs.</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Onglet Email */}
              {activeTab === 'email' && (
                <div>
                  <div className="row mb-4">
                    <div className="col-12">
                      <div className="alert alert-warning">
                        <i className="fa fa-exclamation-triangle me-2"></i>
                        <strong>Attention :</strong> Ces paramètres sont sensibles. Assurez-vous de les configurer correctement pour l'envoi d'emails.
                      </div>
                    </div>
                  </div>

                  <div className="card mb-4 shadow-sm email-card-smtp">
                    <div className="card-header">
                      <h6 className="m-0 font-weight-bold text-white">
                        <i className="fa fa-server me-2"></i>
                        Configuration SMTP
                      </h6>
                    </div>
                    <div className="card-body">
                      <div className="row mb-3">
                        <div className="col-md-8">
                          <label className="form-label font-weight-bold text-white">Serveur SMTP</label>
                          <input
                            type="text"
                            className="form-control shadow-sm email-smtp-input"
                            value={settings.email.smtp_host}
                            onChange={(e) => handleInputChange('email', 'smtp_host', e.target.value)}
                            placeholder="smtp.gmail.com"
                          />
                        </div>
                        <div className="col-md-4">
                          <label className="form-label font-weight-bold text-white">Port SMTP</label>
                          <input
                            type="number"
                            className="form-control shadow-sm email-smtp-input"
                            value={settings.email.smtp_port}
                            onChange={(e) => handleInputChange('email', 'smtp_port', e.target.value)}
                            placeholder="587"
                          />
                        </div>
                      </div>
                      
                      <div className="row mb-3">
                        <div className="col-md-6">
                          <label className="form-label font-weight-bold">Utilisateur SMTP</label>
                          <input
                            type="email"
                            className="form-control"
                            value={settings.email.smtp_user}
                            onChange={(e) => handleInputChange('email', 'smtp_user', e.target.value)}
                            placeholder="votre-email@gmail.com"
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label font-weight-bold">Mot de passe SMTP</label>
                          <input
                            type="password"
                            className="form-control"
                            value={settings.email.smtp_password}
                            onChange={(e) => handleInputChange('email', 'smtp_password', e.target.value)}
                            placeholder="••••••••"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="card">
                    <div className="card-header">
                      <h6 className="m-0 font-weight-bold text-primary">
                        <i className="fa fa-envelope me-2"></i>
                        Configuration expéditeur
                      </h6>
                    </div>
                    <div className="card-body">
                      <div className="row mb-3">
                        <div className="col-md-6">
                          <label className="form-label font-weight-bold">Nom de l'expéditeur</label>
                          <input
                            type="text"
                            className="form-control"
                            value={settings.email.from_name}
                            onChange={(e) => handleInputChange('email', 'from_name', e.target.value)}
                            placeholder="Tourist Travel Agency"
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label font-weight-bold">Email de l'expéditeur</label>
                          <input
                            type="email"
                            className="form-control"
                            value={settings.email.from_email}
                            onChange={(e) => handleInputChange('email', 'from_email', e.target.value)}
                            placeholder="noreply@travelagency.com"
                          />
                        </div>
                      </div>
                      
                      <div className="alert alert-info">
                        <i className="fa fa-info-circle me-2"></i>
                        Ces paramètres sont utilisés pour l'envoi automatique des emails de confirmation de réservation.
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Onglet Paiement */}
              {activeTab === 'paiement' && (
                <div>
                  <div className="row mb-4">
                    <div className="col-12">
                      <div className="alert alert-danger">
                        <i className="fa fa-shield-alt me-2"></i>
                        <strong>Sécurité :</strong> Ces informations sont confidentielles. Ne les partagez jamais.
                      </div>
                    </div>
                  </div>

                  <div className="card mb-4 shadow-sm payment-card-stripe">
                    <div className="card-header">
                      <h6 className="m-0 font-weight-bold text-white">
                        <i className="fab fa-stripe me-2"></i>
                        Configuration Stripe
                      </h6>
                    </div>
                    <div className="card-body">
                      <div className="row mb-3">
                        <div className="col-md-6">
                          <label className="form-label font-weight-bold">Clé publique Stripe</label>
                          <input
                            type="text"
                            className="form-control"
                            value={settings.paiement.stripe_public_key}
                            onChange={(e) => handleInputChange('paiement', 'stripe_public_key', e.target.value)}
                            placeholder="pk_test_..."
                          />
                          <div className="text-muted small mt-1">Cette clé peut être visible côté client.</div>
                        </div>
                        <div className="col-md-6">
                          <label className="form-label font-weight-bold">Clé secrète Stripe</label>
                          <input
                            type="password"
                            className="form-control"
                            value={settings.paiement.stripe_secret_key}
                            onChange={(e) => handleInputChange('paiement', 'stripe_secret_key', e.target.value)}
                            placeholder="sk_test_..."
                          />
                          <div className="text-danger small mt-1">
                            <i className="fa fa-exclamation-triangle me-1"></i>
                            Gardez cette clé secrète !
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="card mb-4">
                    <div className="card-header">
                      <h6 className="m-0 font-weight-bold text-primary">
                        <i className="fab fa-paypal me-2"></i>
                        Configuration PayPal
                      </h6>
                    </div>
                    <div className="card-body">
                      <div className="row mb-3">
                        <div className="col-md-6">
                          <label className="form-label font-weight-bold">Client ID PayPal</label>
                          <input
                            type="text"
                            className="form-control"
                            value={settings.paiement.paypal_client_id}
                            onChange={(e) => handleInputChange('paiement', 'paypal_client_id', e.target.value)}
                            placeholder="sb_..."
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label font-weight-bold">Secret PayPal</label>
                          <input
                            type="password"
                            className="form-control"
                            value={settings.paiement.paypal_secret}
                            onChange={(e) => handleInputChange('paiement', 'paypal_secret', e.target.value)}
                            placeholder="••••••••"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="card">
                    <div className="card-header">
                      <h6 className="m-0 font-weight-bold text-primary">
                        <i className="fa fa-cog me-2"></i>
                        Paramètres généraux
                      </h6>
                    </div>
                    <div className="card-body">
                      <div className="row mb-3">
                        <div className="col-md-6">
                          <label className="form-label font-weight-bold">Devise par défaut</label>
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
                          <label className="form-label font-weight-bold">Taux de commission (%)</label>
                          <div className="input-group">
                            <input
                              type="number"
                              className="form-control"
                              value={settings.paiement.taux_commission}
                              onChange={(e) => handleInputChange('paiement', 'taux_commission', e.target.value)}
                              min="0"
                              max="100"
                              step="0.1"
                            />
                            <span className="input-group-text">%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Onglet Notifications */}
              {activeTab === 'notifications' && (
                <div>
                  <div className="row mb-4">
                    <div className="col-12">
                      <div className="alert alert-info">
                        <i className="fa fa-info-circle me-2"></i>
                        <strong>Information :</strong> Configurez les notifications automatiques envoyées aux clients et administrateurs.
                      </div>
                    </div>
                  </div>

                  <div className="card mb-4 shadow-sm notification-card-email">
                    <div className="card-header">
                      <h6 className="m-0 font-weight-bold text-white">
                        <i className="fa fa-envelope me-2"></i>
                        Notifications Email
                      </h6>
                    </div>
                    <div className="card-body">
                      <div className="row">
                        <div className="col-md-6 mb-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              checked={settings.notifications.email_reservation}
                              onChange={(e) => handleInputChange('notifications', 'email_reservation', e.target.checked)}
                            />
                            <label className="form-check-label font-weight-bold">
                              Email de nouvelle réservation
                            </label>
                            <div className="text-muted small">Notifier l'admin lors d'une nouvelle réservation</div>
                          </div>
                        </div>
                        
                        <div className="col-md-6 mb-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              checked={settings.notifications.email_confirmation}
                              onChange={(e) => handleInputChange('notifications', 'email_confirmation', e.target.checked)}
                            />
                            <label className="form-check-label font-weight-bold">
                              Email de confirmation
                            </label>
                            <div className="text-muted small">Confirmer la réservation au client par email</div>
                          </div>
                        </div>
                        
                        <div className="col-md-6 mb-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              checked={settings.notifications.email_rappel}
                              onChange={(e) => handleInputChange('notifications', 'email_rappel', e.target.checked)}
                            />
                            <label className="form-check-label font-weight-bold">
                              Email de rappel
                            </label>
                            <div className="text-muted small">Rappel automatique 7 jours avant le voyage</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="card mb-4">
                    <div className="card-header">
                      <h6 className="m-0 font-weight-bold text-primary">
                        <i className="fa fa-sms me-2"></i>
                        Notifications SMS
                      </h6>
                    </div>
                    <div className="card-body">
                      <div className="row">
                        <div className="col-md-6 mb-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              checked={settings.notifications.sms_reservation}
                              onChange={(e) => handleInputChange('notifications', 'sms_reservation', e.target.checked)}
                            />
                            <label className="form-check-label font-weight-bold">
                              SMS de nouvelle réservation
                            </label>
                            <div className="text-muted small">Notifier par SMS lors d'une réservation</div>
                          </div>
                        </div>
                        
                        <div className="col-md-6 mb-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              checked={settings.notifications.sms_confirmation}
                              onChange={(e) => handleInputChange('notifications', 'sms_confirmation', e.target.checked)}
                            />
                            <label className="form-check-label font-weight-bold">
                              SMS de confirmation
                            </label>
                            <div className="text-muted small">Confirmer la réservation par SMS</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="card">
                    <div className="card-header">
                      <h6 className="m-0 font-weight-bold text-primary">
                        <i className="fa fa-bell me-2"></i>
                        Notifications Push
                      </h6>
                    </div>
                    <div className="card-body">
                      <div className="form-check mb-3">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={settings.notifications.push_notifications}
                          onChange={(e) => handleInputChange('notifications', 'push_notifications', e.target.checked)}
                        />
                        <label className="form-check-label font-weight-bold">
                          Activer les notifications push
                        </label>
                        <div className="text-muted small">Notifications en temps réel dans le navigateur</div>
                      </div>
                      
                      <div className="alert alert-warning">
                        <i className="fa fa-exclamation-triangle me-2"></i>
                        <strong>Note :</strong> Les notifications SMS nécessitent une configuration API supplémentaire (Twilio, etc.).
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Bouton de sauvegarde global */}
              <div className="row mt-3">
                <div className="col-12 text-center">
                  <div className="final-save-container">
                    <button
                      onClick={saveSettings}
                      className="btn btn-lg final-save-btn"
                    >
                      <i className="fa fa-save me-2"></i>
                      💾 Sauvegarder Configuration
                    </button>
                    {message && (
                      <div className="alert mt-3 final-success-alert">
                        <i className="fa fa-check-circle me-2"></i>
                        ✅ {message}
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminParametres;
