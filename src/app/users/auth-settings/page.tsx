'use client';

import React, { useState } from 'react';
import {
  KeyIcon,
  ShieldCheckIcon,
  ClockIcon,
  LockClosedIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  CogIcon,
  EyeIcon,
  EyeSlashIcon,
  DevicePhoneMobileIcon,
  ComputerDesktopIcon
} from '@heroicons/react/24/outline';

interface AuthSettings {
  passwordPolicy: {
    minLength: number;
    requireUppercase: boolean;
    requireLowercase: boolean;
    requireNumbers: boolean;
    requireSpecialChars: boolean;
    passwordExpiry: number;
    passwordHistory: number;
  };
  sessionSettings: {
    sessionTimeout: number;
    maxConcurrentSessions: number;
    rememberMeEnabled: boolean;
    rememberMeDuration: number;
  };
  securitySettings: {
    twoFactorEnabled: boolean;
    accountLockoutEnabled: boolean;
    maxFailedAttempts: number;
    lockoutDuration: number;
    ipWhitelistEnabled: boolean;
  };
  loginSettings: {
    allowedLoginMethods: string[];
    ssoEnabled: boolean;
    ldapEnabled: boolean;
    socialLoginEnabled: boolean;
  };
}

const currentSettings: AuthSettings = {
  passwordPolicy: {
    minLength: 8,
    requireUppercase: true,
    requireLowercase: true,
    requireNumbers: true,
    requireSpecialChars: true,
    passwordExpiry: 90,
    passwordHistory: 5
  },
  sessionSettings: {
    sessionTimeout: 30,
    maxConcurrentSessions: 3,
    rememberMeEnabled: true,
    rememberMeDuration: 30
  },
  securitySettings: {
    twoFactorEnabled: true,
    accountLockoutEnabled: true,
    maxFailedAttempts: 5,
    lockoutDuration: 15,
    ipWhitelistEnabled: false
  },
  loginSettings: {
    allowedLoginMethods: ['username', 'email'],
    ssoEnabled: false,
    ldapEnabled: true,
    socialLoginEnabled: false
  }
};

interface SecurityEvent {
  id: string;
  type: 'failed_login' | 'account_locked' | 'password_changed' | 'mfa_enabled';
  user: string;
  timestamp: string;
  ipAddress: string;
  details: string;
}

const recentSecurityEvents: SecurityEvent[] = [
  {
    id: '1',
    type: 'failed_login',
    user: 'jane.smith',
    timestamp: '2024-01-15 09:25:42',
    ipAddress: '192.168.1.105',
    details: 'Failed login attempt - invalid password'
  },
  {
    id: '2',
    type: 'account_locked',
    user: 'mike.wilson',
    timestamp: '2024-01-15 08:45:30',
    ipAddress: '192.168.1.110',
    details: 'Account locked after 5 failed attempts'
  },
  {
    id: '3',
    type: 'password_changed',
    user: 'john.doe',
    timestamp: '2024-01-15 08:30:15',
    ipAddress: '192.168.1.100',
    details: 'Password successfully changed'
  },
  {
    id: '4',
    type: 'mfa_enabled',
    user: 'sarah.johnson',
    timestamp: '2024-01-15 08:15:20',
    ipAddress: '192.168.1.75',
    details: 'Two-factor authentication enabled'
  }
];

function SecurityEventBadge({ type }: { type: SecurityEvent['type'] }) {
  const config = {
    failed_login: { color: 'bg-red-100 text-red-800', icon: ExclamationTriangleIcon, text: 'Failed Login' },
    account_locked: { color: 'bg-orange-100 text-orange-800', icon: LockClosedIcon, text: 'Account Locked' },
    password_changed: { color: 'bg-green-100 text-green-800', icon: CheckCircleIcon, text: 'Password Changed' },
    mfa_enabled: { color: 'bg-blue-100 text-blue-800', icon: ShieldCheckIcon, text: 'MFA Enabled' }
  };
  
  const eventConfig = config[type];
  const Icon = eventConfig.icon;
  
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${eventConfig.color}`}>
      <Icon className="w-3 h-3 mr-1" />
      {eventConfig.text}
    </span>
  );
}

export default function AuthenticationSettings() {
  const [activeTab, setActiveTab] = useState<'password' | 'session' | 'security' | 'login' | 'events'>('password');
  const [settings, setSettings] = useState<AuthSettings>(currentSettings);
  const [showPassword, setShowPassword] = useState(false);

  const updatePasswordPolicy = (field: keyof AuthSettings['passwordPolicy'], value: any) => {
    setSettings(prev => ({
      ...prev,
      passwordPolicy: {
        ...prev.passwordPolicy,
        [field]: value
      }
    }));
  };

  const updateSessionSettings = (field: keyof AuthSettings['sessionSettings'], value: any) => {
    setSettings(prev => ({
      ...prev,
      sessionSettings: {
        ...prev.sessionSettings,
        [field]: value
      }
    }));
  };

  const updateSecuritySettings = (field: keyof AuthSettings['securitySettings'], value: any) => {
    setSettings(prev => ({
      ...prev,
      securitySettings: {
        ...prev.securitySettings,
        [field]: value
      }
    }));
  };

  const updateLoginSettings = (field: keyof AuthSettings['loginSettings'], value: any) => {
    setSettings(prev => ({
      ...prev,
      loginSettings: {
        ...prev.loginSettings,
        [field]: value
      }
    }));
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Authentication Settings</h1>
            <p className="text-gray-600 mt-1">Configure authentication policies and security settings</p>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center">
            <CheckCircleIcon className="h-5 w-5 mr-2" />
            Save Settings
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('password')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'password'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <KeyIcon className="h-5 w-5 inline mr-2" />
              Password Policy
            </button>
            <button
              onClick={() => setActiveTab('session')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'session'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <ClockIcon className="h-5 w-5 inline mr-2" />
              Session Management
            </button>
            <button
              onClick={() => setActiveTab('security')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'security'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <ShieldCheckIcon className="h-5 w-5 inline mr-2" />
              Security Settings
            </button>
            <button
              onClick={() => setActiveTab('login')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'login'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <CogIcon className="h-5 w-5 inline mr-2" />
              Login Methods
            </button>
            <button
              onClick={() => setActiveTab('events')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'events'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <ExclamationTriangleIcon className="h-5 w-5 inline mr-2" />
              Security Events
            </button>
          </nav>
        </div>
      </div>

      {/* Password Policy Tab */}
      {activeTab === 'password' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Password Policy Configuration</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Minimum Password Length
              </label>
              <input
                type="number"
                min="6"
                max="32"
                value={settings.passwordPolicy.minLength}
                onChange={(e) => updatePasswordPolicy('minLength', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password Expiry (days)
              </label>
              <input
                type="number"
                min="30"
                max="365"
                value={settings.passwordPolicy.passwordExpiry}
                onChange={(e) => updatePasswordPolicy('passwordExpiry', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="mt-6">
            <h4 className="text-sm font-medium text-gray-900 mb-4">Password Requirements</h4>
            <div className="space-y-3">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings.passwordPolicy.requireUppercase}
                  onChange={(e) => updatePasswordPolicy('requireUppercase', e.target.checked)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-700">Require uppercase letters</span>
              </label>
              
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings.passwordPolicy.requireLowercase}
                  onChange={(e) => updatePasswordPolicy('requireLowercase', e.target.checked)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-700">Require lowercase letters</span>
              </label>
              
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings.passwordPolicy.requireNumbers}
                  onChange={(e) => updatePasswordPolicy('requireNumbers', e.target.checked)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-700">Require numbers</span>
              </label>
              
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings.passwordPolicy.requireSpecialChars}
                  onChange={(e) => updatePasswordPolicy('requireSpecialChars', e.target.checked)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-700">Require special characters</span>
              </label>
            </div>
          </div>
          
          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password History (prevent reuse of last N passwords)
            </label>
            <input
              type="number"
              min="0"
              max="24"
              value={settings.passwordPolicy.passwordHistory}
              onChange={(e) => updatePasswordPolicy('passwordHistory', parseInt(e.target.value))}
              className="w-full md:w-1/3 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      )}

      {/* Session Management Tab */}
      {activeTab === 'session' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Session Management Settings</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Session Timeout (minutes)
              </label>
              <input
                type="number"
                min="5"
                max="480"
                value={settings.sessionSettings.sessionTimeout}
                onChange={(e) => updateSessionSettings('sessionTimeout', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Max Concurrent Sessions
              </label>
              <input
                type="number"
                min="1"
                max="10"
                value={settings.sessionSettings.maxConcurrentSessions}
                onChange={(e) => updateSessionSettings('maxConcurrentSessions', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="mt-6">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={settings.sessionSettings.rememberMeEnabled}
                onChange={(e) => updateSessionSettings('rememberMeEnabled', e.target.checked)}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700">Enable "Remember Me" option</span>
            </label>
          </div>
          
          {settings.sessionSettings.rememberMeEnabled && (
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Remember Me Duration (days)
              </label>
              <input
                type="number"
                min="1"
                max="365"
                value={settings.sessionSettings.rememberMeDuration}
                onChange={(e) => updateSessionSettings('rememberMeDuration', parseInt(e.target.value))}
                className="w-full md:w-1/3 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          )}
        </div>
      )}

      {/* Security Settings Tab */}
      {activeTab === 'security' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Security Settings</h3>
          
          <div className="space-y-6">
            <div>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings.securitySettings.twoFactorEnabled}
                  onChange={(e) => updateSecuritySettings('twoFactorEnabled', e.target.checked)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-700">Enable Two-Factor Authentication</span>
              </label>
            </div>
            
            <div>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings.securitySettings.accountLockoutEnabled}
                  onChange={(e) => updateSecuritySettings('accountLockoutEnabled', e.target.checked)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-700">Enable Account Lockout</span>
              </label>
            </div>
            
            {settings.securitySettings.accountLockoutEnabled && (
              <div className="ml-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Max Failed Attempts
                  </label>
                  <input
                    type="number"
                    min="3"
                    max="10"
                    value={settings.securitySettings.maxFailedAttempts}
                    onChange={(e) => updateSecuritySettings('maxFailedAttempts', parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Lockout Duration (minutes)
                  </label>
                  <input
                    type="number"
                    min="5"
                    max="1440"
                    value={settings.securitySettings.lockoutDuration}
                    onChange={(e) => updateSecuritySettings('lockoutDuration', parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            )}
            
            <div>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings.securitySettings.ipWhitelistEnabled}
                  onChange={(e) => updateSecuritySettings('ipWhitelistEnabled', e.target.checked)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-700">Enable IP Whitelist</span>
              </label>
            </div>
          </div>
        </div>
      )}

      {/* Login Methods Tab */}
      {activeTab === 'login' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Login Methods Configuration</h3>
          
          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-3">Allowed Login Methods</h4>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={settings.loginSettings.allowedLoginMethods.includes('username')}
                    onChange={(e) => {
                      const methods = settings.loginSettings.allowedLoginMethods;
                      if (e.target.checked) {
                        updateLoginSettings('allowedLoginMethods', [...methods, 'username']);
                      } else {
                        updateLoginSettings('allowedLoginMethods', methods.filter(m => m !== 'username'));
                      }
                    }}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">Username</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={settings.loginSettings.allowedLoginMethods.includes('email')}
                    onChange={(e) => {
                      const methods = settings.loginSettings.allowedLoginMethods;
                      if (e.target.checked) {
                        updateLoginSettings('allowedLoginMethods', [...methods, 'email']);
                      } else {
                        updateLoginSettings('allowedLoginMethods', methods.filter(m => m !== 'email'));
                      }
                    }}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">Email Address</span>
                </label>
              </div>
            </div>
            
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-3">Authentication Providers</h4>
              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={settings.loginSettings.ssoEnabled}
                    onChange={(e) => updateLoginSettings('ssoEnabled', e.target.checked)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">Single Sign-On (SSO)</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={settings.loginSettings.ldapEnabled}
                    onChange={(e) => updateLoginSettings('ldapEnabled', e.target.checked)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">LDAP/Active Directory</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={settings.loginSettings.socialLoginEnabled}
                    onChange={(e) => updateLoginSettings('socialLoginEnabled', e.target.checked)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">Social Login (Google, Microsoft)</span>
                </label>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Security Events Tab */}
      {activeTab === 'events' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Recent Security Events</h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Event Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Timestamp
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    IP Address
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Details
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentSecurityEvents.map((event) => (
                  <tr key={event.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <SecurityEventBadge type={event.type} />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {event.user}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {event.timestamp}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {event.ipAddress}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {event.details}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Summary Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-2xl font-bold text-green-600">
            {settings.securitySettings.twoFactorEnabled ? 'ON' : 'OFF'}
          </div>
          <div className="text-sm text-gray-600">Two-Factor Auth</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-2xl font-bold text-blue-600">{settings.sessionSettings.sessionTimeout}m</div>
          <div className="text-sm text-gray-600">Session Timeout</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-2xl font-bold text-orange-600">{settings.securitySettings.maxFailedAttempts}</div>
          <div className="text-sm text-gray-600">Max Failed Attempts</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-2xl font-bold text-red-600">{recentSecurityEvents.filter(e => e.type === 'failed_login').length}</div>
          <div className="text-sm text-gray-600">Recent Failed Logins</div>
        </div>
      </div>
    </div>
  );
}