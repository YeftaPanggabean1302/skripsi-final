<?php

namespace App\Providers;

use App\Events\ApprovalEvent;
use App\Events\FPKKHeadcountApproved;
use App\Listeners\Bast\BastApprovalListener;
use App\Listeners\Bast\BastApprovedRejectedListener;
use App\Listeners\Bast\BastFeedbackRevisionListener;
use Illuminate\Auth\Events\Registered;
use App\Listeners\LogHeadcountTransaction;
use App\Listeners\Pks\PksApprovalListener;
use App\Listeners\Spm\SpmApprovalListener;
use App\Listeners\Fpkk\FpkkApprovalListener;
use App\Listeners\Pks\PksApprovedRejectedListener;
use App\Listeners\Pks\PksFeedbackRevisionListener;
use App\Listeners\Spm\SpmApprovedRejectedListener;
use App\Listeners\Spm\SpmFeedbackRevisionListener;
use App\Listeners\Fpkk\FpkkApprovedRejectedListener;
use App\Listeners\Fpkk\FpkkFeedbackRevisionListener;
use App\Listeners\Proposal\ProposalApprovalListener;
use App\Listeners\LegalReview\LegalReviewApprovalListener;
use App\Listeners\Proposal\ProposalApprovedRejectedListener;
use App\Listeners\Proposal\ProposalFeedbackRevisionListener;
use Illuminate\Auth\Listeners\SendEmailVerificationNotification;
use App\Listeners\LegalReview\LegalReviewApprovedRejectedListener;
use App\Listeners\LegalReview\LegalReviewFeedbackRevisionListener;
use App\Listeners\DistributionMemo\DistributionMemoApprovalListener;
use App\Listeners\DistributionMemo\DistributionMemoApprovedRejectedListener;
use App\Listeners\DistributionMemo\DistributionMemoFeedbackRevisionListener;
use App\Listeners\LegalReviewSubmission\LegalReviewSubmissionApprovalListener;
use App\Listeners\LegalReviewSubmission\LegalReviewSubmissionSendToPicDhListener;
use Illuminate\Foundation\Support\Providers\EventServiceProvider as ServiceProvider;
use App\Listeners\LegalReviewSubmission\LegalReviewSubmissionApprovedRejectedListener;
use App\Listeners\LegalReviewSubmission\LegalReviewSubmissionFeedbackRevisionListener;
use Illuminate\Support\Facades\Event;
use App\Domain\IAM\Models\User;
use Illuminate\Support\Facades\Auth;
use Slides\Saml2\Events\SignedOut;
use Illuminate\Support\Facades\Session;


class EventServiceProvider extends ServiceProvider
{
    /**
     * The event listener mappings for the application.
     *
     * @var array
     */
    protected $listen = [
        Registered::class => [
            SendEmailVerificationNotification::class,
        ],
        FPKKHeadcountApproved::class => [
            LogHeadcountTransaction::class,
        ],
        ApprovalEvent::class => [
            ProposalApprovalListener::class,
            ProposalApprovedRejectedListener::class,
            ProposalFeedbackRevisionListener::class,

            DistributionMemoApprovalListener::class,
            DistributionMemoApprovedRejectedListener::class,
            DistributionMemoFeedbackRevisionListener::class,

            LegalReviewSubmissionApprovalListener::class,
            LegalReviewSubmissionApprovedRejectedListener::class,
            LegalReviewSubmissionFeedbackRevisionListener::class,
            LegalReviewSubmissionSendToPicDhListener::class,

            LegalReviewApprovalListener::class,
            LegalReviewApprovedRejectedListener::class,
            LegalReviewFeedbackRevisionListener::class,

            PksApprovalListener::class,
            PksApprovedRejectedListener::class,
            PksFeedbackRevisionListener::class,

            FpkkApprovalListener::class,
            FpkkApprovedRejectedListener::class,
            FpkkFeedbackRevisionListener::class,

            BastApprovalListener::class,
            BastApprovedRejectedListener::class,
            BastFeedbackRevisionListener::class,

            SpmApprovalListener::class,
            SpmApprovedRejectedListener::class,
            SpmFeedbackRevisionListener::class,
        ],
    ];

    /**
     * Register any events for your application.
     *
     * @return void
     */
    public function boot()
    {
        parent::boot();
        Event::listen(\Slides\Saml2\Events\SignedIn::class, function (
            \Slides\Saml2\Events\SignedIn $event
        ) {
            $messageId = $event->getAuth()->getLastMessageId();

            // your own code preventing reuse of a $messageId to stop replay attacks
            $samlUser = $event->getSaml2User();

            $userData = [
                "id" => $samlUser->getUserId(),
                "attributes" => $samlUser->getAttributes(),
                "assertion" => $samlUser->getRawSamlAssertion(),
            ];

            $email =
                $userData["attributes"][
                    "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"
                ][0];
            logger($email);

            // get nik from email
            $arrayEmail = explode("@", $email);
            $nik = $arrayEmail[0];
            logger($nik);

            if (is_numeric($nik)) {
                $user = User::where("nik", $nik)->first();
            } else {
                $user = User::where("email", $email)->first();
            }
            logger($user);

            if (!@$user || !isset($user)) {
                session()->flash("login_error", __("auth.failed"));
                return redirect()->route("home");
            }

            // Login a user.
            Auth::login($user);
        });

        Event::listen("Slides\Saml2\Events\SignedOut", function (
            SignedOut $event
        ) {
            Auth::logout();
            Session::save();
        });
    }
}
