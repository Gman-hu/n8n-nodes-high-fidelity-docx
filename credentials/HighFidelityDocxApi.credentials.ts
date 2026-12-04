import type {
    IAuthenticateGeneric,
    Icon,
    ICredentialTestRequest,
    ICredentialType,
    INodeProperties,
} from 'n8n-workflow';

export class HighFidelityDocxApi implements ICredentialType {
    name = 'highFidelityDocxApi';

    displayName = 'High-Fidelity Document Compiler API';

    icon: Icon = {
        light: 'file:highFidelityDocx.svg',
        dark: 'file:highFidelityDocx.dark.svg',
    };

    documentationUrl = 'https://gman-hu.github.io/high-fidelity-docx-showcase/';

    properties: INodeProperties[] = [
        {
            displayName: 'API Key',
            name: 'apiKey',
            type: 'string',
            typeOptions: {
                password: true,
            },
            default: '',
            required: true,
            description:
                'Bearer API key from the HFDCE Showcase Portal (Sandbox 100 docs/mo free, Startup, or Scale)',
        },
        {
            displayName: 'Base URL',
            name: 'baseUrl',
            type: 'string',
            default: 'https://ast-document-engine-api.onrender.com',
            required: true,
            description: 'Base URL of the stateless High-Fidelity Document Compilation Engine API',
        },
    ];

    authenticate: IAuthenticateGeneric = {
        type: 'generic',
        properties: {
            headers: {
                Authorization: '=Bearer {{$credentials.apiKey}}',
            },
        },
    };

    test: ICredentialTestRequest = {
        request: {
            baseURL: '={{$credentials.baseUrl}}',
            url: '/health',
            method: 'GET',
        },
    };
}