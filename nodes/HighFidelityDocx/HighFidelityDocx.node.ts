import type {
    IDataObject,
    IExecuteFunctions,
    INodeExecutionData,
    INodeType,
    INodeTypeDescription,
    JsonObject,
} from 'n8n-workflow';
import { NodeApiError, NodeConnectionTypes, NodeOperationError } from 'n8n-workflow';

interface CompileApiResponse extends IDataObject {
    compiled_docx_base64?: string | null;
    expires_in_seconds?: number | null;
    filename: string;
    presigned_url?: string | null;
    warnings?: string[];
}

async function resolveBaseUrl(context: IExecuteFunctions): Promise<string> {
    const credentials = await context.getCredentials('highFidelityDocxApi');
    return String(
        credentials.baseUrl || 'https://ast-document-engine-api.onrender.com',
    ).replace(/\/+$/, '');
}

async function downloadPresignedUrl(
    context: IExecuteFunctions,
    presignedUrl: string,
): Promise<Buffer> {
    const downloadedArrayBuffer = (await context.helpers.httpRequest({
        method: 'GET',
        url: presignedUrl,
        encoding: 'arraybuffer',
    })) as ArrayBuffer;
    return Buffer.from(downloadedArrayBuffer);
}

export class HighFidelityDocx implements INodeType {
    description: INodeTypeDescription = {
        displayName: 'High-Fidelity Document Compiler',
        name: 'highFidelityDocx',
        icon: {
            light: 'file:highFidelityDocx.svg',
            dark: 'file:highFidelityDocx.dark.svg',
        },
        group: ['transform'],
        version: 1,
        subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
        description:
            'Compile LLM Markdown, native OMML LaTeX equations, auto-scaled tables, and Mermaid diagrams into governed corporate Word (.docx) templates',
        defaults: {
            name: 'High-Fidelity Document Compiler',
        },
        usableAsTool: true,
        inputs: [NodeConnectionTypes.Main],
        outputs: [NodeConnectionTypes.Main],
        credentials: [
            {
                name: 'highFidelityDocxApi',
                required: true,
            },
        ],
        properties: [
            {
                displayName: 'Resource',
                name: 'resource',
                type: 'options',
                noDataExpression: true,
                options: [
                    {
                        name: 'Document',
                        value: 'document',
                    },
                ],
                default: 'document',
            },
            {
                displayName: 'Operation',
                name: 'operation',
                type: 'options',
                noDataExpression: true,
                displayOptions: {
                    show: {
                        resource: ['document'],
                    },
                },
                options: [
                    {
                        name: 'Check Health',
                        value: 'checkHealth',
                        description: 'Verify stateless API readiness and active Rust kernel status',
                        action: 'Check API health',
                    },
                    {
                        name: 'Compile',
                        value: 'compile',
                        description:
                            'Compile Markdown, LaTeX, HTML, code, and diagrams into a Word document',
                        action: 'Compile a document',
                    },
                ],
                default: 'compile',
            },
            {
                displayName: 'Markdown Payload',
                name: 'markdownPayload',
                type: 'string',
                typeOptions: {
                    rows: 8,
                },
                displayOptions: {
                    show: {
                        resource: ['document'],
                        operation: ['compile'],
                    },
                },
                default: '',
                placeholder:
                    '# Q4 Executive Brief\n\n| Metric | Value |\n|---|---|\n| Kernel | Rust PyO3 |\n\n$$E = mc^2$$',
                required: true,
                description:
                    'Raw Markdown, LaTeX math, HTML, code blocks, Mermaid, or stitched JSON output from upstream AI nodes',
            },
            {
                displayName: 'Template Source',
                name: 'templateSource',
                type: 'options',
                displayOptions: {
                    show: {
                        resource: ['document'],
                        operation: ['compile'],
                    },
                },
                options: [
                    {
                        name: 'Corporate Template Binary',
                        value: 'binary',
                        description:
                            'Inject into an upstream .docx binary while preserving headers, footers, and margins',
                    },
                    {
                        name: 'Default Fallback Template',
                        value: 'fallback',
                        description:
                            'Synthesize a clean modern A4 Word container in RAM for quick sandbox testing',
                    },
                    {
                        name: 'Domain Preset',
                        value: 'preset',
                        description:
                            'Route automatically or explicitly to a built-in corporate layout preset',
                    },
                ],
                default: 'binary',
                required: true,
                description: 'How the target Microsoft Word (.docx) container template is supplied',
            },
            {
                displayName: 'Input Binary Field',
                name: 'templateBinaryPropertyName',
                type: 'string',
                displayOptions: {
                    show: {
                        resource: ['document'],
                        operation: ['compile'],
                        templateSource: ['binary'],
                    },
                },
                default: 'data',
                required: true,
                description:
                    'Name of the incoming binary property containing your corporate .docx template',
            },
            {
                displayName: 'Domain Preset',
                name: 'templatePreset',
                type: 'options',
                displayOptions: {
                    show: {
                        resource: ['document'],
                        operation: ['compile'],
                        templateSource: ['preset'],
                    },
                },
                options: [
                    {
                        name: 'Academic Journal',
                        value: 'academic_journal',
                    },
                    {
                        name: 'Automatic Domain Selection',
                        value: 'auto',
                    },
                    {
                        name: 'Creative Production Bible',
                        value: 'creative_production_bible',
                    },
                    {
                        name: 'Executive Brief',
                        value: 'executive_brief',
                    },
                    {
                        name: 'Financial Executive Audit',
                        value: 'financial_executive_audit',
                    },
                    {
                        name: 'Technical Runbook',
                        value: 'technical_rfc_runbook',
                    },
                ],
                default: 'auto',
                required: true,
                description: 'Built-in corporate layout preset synthesized in sub-millisecond RAM',
            },
            {
                displayName: 'Output Binary Field',
                name: 'outputBinaryPropertyName',
                type: 'string',
                displayOptions: {
                    show: {
                        resource: ['document'],
                        operation: ['compile'],
                    },
                },
                default: 'data',
                required: true,
                description: 'Name of the binary property where the compiled .docx file will be stored',
            },
            {
                displayName: 'Additional Fields',
                name: 'additionalFields',
                type: 'collection',
                placeholder: 'Add Field',
                default: {},
                displayOptions: {
                    show: {
                        resource: ['document'],
                        operation: ['compile'],
                    },
                },
                options: [
                    {
                        displayName: 'Delivery Mode',
                        name: 'deliveryMode',
                        type: 'options',
                        options: [
                            {
                                name: 'Automatic',
                                value: 'auto',
                                description:
                                    'Inline Base64 up to 4.5 MB and ephemeral cloud download URL above 4.5 MB',
                            },
                            {
                                name: 'Inline Base64',
                                value: 'base64',
                                description: 'Return Base64 payload directly inside the JSON response',
                            },
                            {
                                name: 'Presigned URL',
                                value: 'presigned_url',
                                description:
                                    'Stream via 5-minute ephemeral URL and hydrate binary automatically',
                            },
                        ],
                        default: 'auto',
                        description:
                            'How compiled .docx binaries are transported from the API before binary hydration',
                    },
                    {
                        displayName: 'Metadata Tags',
                        name: 'metadataTags',
                        type: 'string',
                        default: '',
                        placeholder: 'Q4-Brief, Finance, Automated',
                        description:
                            'Comma-separated Dublin Core keywords injected into docProps/core.xml',
                    },
                    {
                        displayName: 'Visual Healing Mode',
                        name: 'visualHealingMode',
                        type: 'options',
                        options: [
                            {
                                name: 'Generative Reconstruct',
                                value: 'generative_reconstruct',
                                description:
                                    'Synthesize context-grounded preview plates for omitted visuals',
                            },
                            {
                                name: 'Governed Placeholder',
                                value: 'governed_placeholder',
                                description:
                                    'Render deterministic zero-latency wireframe slates and status pills',
                            },
                            {
                                name: 'Vector Schematic',
                                value: 'schematic_svg',
                                description:
                                    'Synthesize clean vector schematics from surrounding technical specs',
                            },
                        ],
                        default: 'governed_placeholder',
                        description: 'How missing or unreachable image references are healed in RAM',
                    },
                ],
            },
        ],
    };

    async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
        const items = this.getInputData();
        const returnData: INodeExecutionData[] = [];

        const baseUrl = await resolveBaseUrl(this);

        for (let i = 0; i < items.length; i++) {
            try {
                const operation = this.getNodeParameter('operation', i) as string;

                if (operation === 'checkHealth') {
                    const healthResponse = (await this.helpers.httpRequestWithAuthentication.call(
                        this,
                        'highFidelityDocxApi',
                        {
                            method: 'GET',
                            url: `${baseUrl}/health`,
                            json: true,
                        },
                    )) as IDataObject;

                    returnData.push({
                        json: healthResponse,
                        pairedItem: { item: i },
                    });
                    continue;
                }

                const markdownPayload = this.getNodeParameter('markdownPayload', i) as string;
                if (!markdownPayload || !markdownPayload.trim()) {
                    throw new NodeOperationError(this.getNode(), 'Markdown Payload cannot be empty', {
                        itemIndex: i,
                    });
                }

                const templateSource = this.getNodeParameter('templateSource', i) as string;
                const outputBinaryPropertyName = this.getNodeParameter(
                    'outputBinaryPropertyName',
                    i,
                ) as string;
                const additionalFields = this.getNodeParameter(
                    'additionalFields',
                    i,
                    {},
                ) as IDataObject;

                const deliveryMode = (additionalFields.deliveryMode as string) || 'auto';
                const visualHealingMode =
                    (additionalFields.visualHealingMode as string) || 'governed_placeholder';
                const rawTags = (additionalFields.metadataTags as string) || '';
                const metadataTags = rawTags
                    .split(',')
                    .map((t) => t.trim())
                    .filter((t) => t.length > 0);

                const requestBody: IDataObject = {
                    markdown_payload: markdownPayload,
                    delivery_mode: deliveryMode,
                    visual_healing_mode: visualHealingMode,
                };

                if (metadataTags.length > 0) {
                    requestBody.metadata_tags = metadataTags;
                }

                if (templateSource === 'binary') {
                    const templateBinaryPropertyName = this.getNodeParameter(
                        'templateBinaryPropertyName',
                        i,
                    ) as string;
                    const itemBinary = items[i].binary;

                    if (!itemBinary || !itemBinary[templateBinaryPropertyName]) {
                        throw new NodeOperationError(
                            this.getNode(),
                            `No corporate .docx binary found in property '${templateBinaryPropertyName}'. Wire an upstream Read/Download File node, or set 'Template Source' to 'Domain Preset'.`,
                            { itemIndex: i },
                        );
                    }

                    const templateBuffer = await this.helpers.getBinaryDataBuffer(
                        i,
                        templateBinaryPropertyName,
                    );
                    requestBody.template_base64 = templateBuffer.toString('base64');
                    requestBody.use_default_template_fallback = false;
                } else if (templateSource === 'preset') {
                    const templatePreset = this.getNodeParameter('templatePreset', i) as string;
                    requestBody.template_preset = templatePreset;
                    requestBody.use_default_template_fallback = false;
                } else {
                    requestBody.template_base64 = null;
                    requestBody.use_default_template_fallback = true;
                }

                const apiResponse = (await this.helpers.httpRequestWithAuthentication.call(
                    this,
                    'highFidelityDocxApi',
                    {
                        method: 'POST',
                        url: `${baseUrl}/v1/compile`,
                        body: requestBody,
                        json: true,
                    },
                )) as CompileApiResponse;

                let compiledDocxBuffer: Buffer;
                if (apiResponse.compiled_docx_base64) {
                    compiledDocxBuffer = Buffer.from(apiResponse.compiled_docx_base64, 'base64');
                } else if (apiResponse.presigned_url) {
                    compiledDocxBuffer = await downloadPresignedUrl(this, apiResponse.presigned_url);
                } else {
                    throw new NodeOperationError(
                        this.getNode(),
                        'API response contained neither compiled_docx_base64 nor presigned_url',
                        { itemIndex: i },
                    );
                }

                const binaryData = await this.helpers.prepareBinaryData(
                    compiledDocxBuffer,
                    apiResponse.filename || 'Compiled_Report.docx',
                    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                );

                returnData.push({
                    json: {
                        filename: apiResponse.filename,
                        delivery_mode_used: apiResponse.presigned_url ? 'presigned_url' : 'base64',
                        presigned_url: apiResponse.presigned_url ?? null,
                        expires_in_seconds: apiResponse.expires_in_seconds ?? null,
                        warnings: apiResponse.warnings ?? [],
                    },
                    binary: {
                        [outputBinaryPropertyName]: binaryData,
                    },
                    pairedItem: { item: i },
                });
            } catch (error) {
                if (this.continueOnFail()) {
                    returnData.push({
                        json: {
                            error: (error as Error).message,
                        },
                        pairedItem: { item: i },
                    });
                    continue;
                }
                if (error instanceof NodeOperationError) {
					throw new NodeOperationError(this.getNode(), error, { itemIndex: i });
				}
                throw new NodeApiError(this.getNode(), error as JsonObject, { itemIndex: i });
            }
        }

        return [returnData];
    }
}