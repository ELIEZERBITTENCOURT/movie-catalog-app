import React, { useState } from 'react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { storageService } from '../services/storageService';

export const Settings = () => {
  const [apiKey, setApiKey] = useState('');

  const handleSaveApiKey = () => {
    if (apiKey.trim()) {
      storageService.saveApiKey(apiKey);
      alert('Chave da API salva com sucesso!');
      setApiKey('');
    } else {
      alert('Por favor, insira uma chave válida');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Configurações da API TMDb</h2>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <h3 className="font-semibold text-blue-900 mb-2">Como obter sua chave da API:</h3>
        <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
          <li>Acesse <a href="https://www.themoviedb.org/" target="_blank" rel="noopener noreferrer" className="underline">themoviedb.org</a></li>
          <li>Crie uma conta gratuita</li>
          <li>Vá em Configurações → API</li>
          <li>Solicite uma chave de API (escolha a opção Developer)</li>
          <li>Cole a chave (API Key v3) abaixo</li>
        </ol>
      </div>

      <div className="space-y-4">
        <Input
          label="Chave da API TMDb"
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
          placeholder="Cole sua chave da API aqui..."
        />

        <Button
          onClick={handleSaveApiKey}
          variant="primary"
          size="lg"
          fullWidth
        >
          Salvar Configuração
        </Button>
      </div>
    </div>
  );
};