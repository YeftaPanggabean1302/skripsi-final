<?php

namespace App\Domain\Whatsapp\Services;

use App\Domain\Notification\Enums\LogChannel;
use App\Domain\Whatsapp\Models\WhatsappAuth;
use App\Domain\Whatsapp\Models\WhatsappContact;
use App\Domain\Whatsapp\Models\WhatsappMessage;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class JatisWhatsappService
{
    /**
     * Token for Jatis Whatsapp API
     *
     * @var string|null
     */
    private ?string $token;

    /**
     * Validate number is valid or not
     *
     * @var boolean
     */
    public bool $is_valid = false;

    /**
     * Set receiver number valid
     *
     * @var array
     */
    public array $receivers = [];

    /**
     * Auth connected to jatis whatsapp
     *
     * @return self
     * @throws \Illuminate\Http\Client\RequestException
     */
    public function connect(): self
    {
        if ($auth = WhatsappAuth::where('expired_at', '>', now())->first()) {
            $this->token = $auth->token;
            return $this;
        }

        $response = Http::acceptJson()
            ->withBasicAuth(config('smi.jatis_wa_username'), config('smi.jatis_wa_password'))
            ->post(rtrim(config('smi.jatis_wa_host'), '/') . '/wa/users/login')
            ->withOptions([
                'verify' => false,
            ]);

        $response->throw();

        if ($response->successful()) {
            if (!$response->json('errors')) {
                $users = $response->json('users');
                $this->token = $users[0]['token'];

                WhatsappAuth::create([
                    'token' => $this->token,
                    'expired_at' => $users[0]['expires_after'],
                ]);

            }
            Log::channel(LogChannel::WHATSAPP)->info("Jatis Connect : " . (!$response->json('errors') ? "Success" : "Failed"));
        }

        return $this;
    }

    /**
     * Check validate number is valid or not
     *
     * @param array $receivers
     * @return self
     * @throws \Illuminate\Http\Client\RequestException
     */
    public function contacts(array $receivers): self
    {
        $response = Http::acceptJson()
            ->withToken($this->token)
            ->post(rtrim(config('smi.jatis_wa_host'), '/') . '/wa/contacts', [
                'contacts' => $receivers,
            ])
            ->withOptions([
                'verify' => false,
            ]);

        $response->throw();

        if ($response->successful()) {
            if (!$response->json('errors')) {
                $contacts = $response->json('contacts');
                foreach ($contacts as $contact) {
                    $this->is_valid = $contact['status'] === 'valid';
                    if ($contact['status'] === 'processing') {
                        $this->contacts([$contact['input']]);
                        continue;
                    }

                    if ($contact['status'] === 'valid') {
                        $this->receivers[] = $contact['wa_id'];
                    }

                    WhatsappContact::updateOrCreate([
                        'whatsapp_number_valid' => $contact['wa_id'],
                    ], [
                        'whatsapp_number_input' => $contact['input'],
                        'whatsapp_status' => $contact['status'],
                    ]);
                }
            }

            Log::channel(LogChannel::WHATSAPP)->info("Jatis Contact : " . (!$response->json('errors') ? "Success" : "Failed"));
        }

        return $this;
    }

    /**
     * Send message to receiver with jatis whatsapp
     *
     * @param WhatsappTemplate $whatsappTemplate
     * @return void
     * @throws \Illuminate\Http\Client\RequestException
     */
    public function messages(WhatsappTemplate $whatsappTemplate): void
    {
        if (!empty($this->receivers)) {
            foreach ($this->receivers as $receiver) {
                $response = Http::acceptJson()
                    ->withToken($this->token)
                    ->post(rtrim(config('smi.jatis_wa_host'), '/') . '/wa/messages', [
                        'to' => $receiver,
                        'recipient_type' => 'individual',
                        'type' => 'template',
                        'template' => [
                            'namespace' => $whatsappTemplate->template_namespace,
                            'name' => $whatsappTemplate->template_name,
                            'language' => $whatsappTemplate->language,
                            'components' => $whatsappTemplate->getComponents(),
                        ],
                    ])
                    ->withOptions([
                        'verify' => false,
                    ]);

                $response->throw();

                if ($response->successful()) {
                    $messages = $response->json('messages');
                    $whatsapp_contact = WhatsappContact::where('whatsapp_number_valid', $receiver)->first();
                    $whatsapp_auth = WhatsappAuth::where('token', $this->token)->first();
                    WhatsappMessage::create([
                        'whatsapp_message_id' => !$response->json('errors') ? $messages[0]['id'] : $response->json('errors')[0]['details'],
                        'whatsapp_contact_id' => $whatsapp_contact->id,
                        'whatsapp_auth_id' => $whatsapp_auth->id,
                    ]);

                    Log::channel(LogChannel::WHATSAPP)->info("Jatis Message : " . (!$response->json('errors') ? "Success" : "Failed"));
                }
            }
        }
    }
}
