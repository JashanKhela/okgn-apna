import Link from "next/link";

export const metadata = {
  title: "Tournament Rules and Waiver | OKGN Winter Mix & Match Soccer Tournament",
  description:
    "Rules, format and participant waiver for the OKGN Winter Mix & Match Soccer Tournament on December 20 at the Rutland Indoor Soccer Dome.",
};

export default function RulesAndWaiverPage() {
  return (
    <section className="w-full bg-[#f5f5f5] py-16 px-4">
      <div className="max-w-3xl mx-auto space-y-10">
        <div className="space-y-3 text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#ee3042]">
            Tournament Rules and Waiver
          </h1>
          <p className="text-gray-700">
            OKGN Winter Mix &amp; Match Soccer Tournament, Sunday, December 20, 2026,
            12:00 PM to 8:00 PM, Rutland Indoor Soccer Dome, Kelowna.
          </p>
          <p>
            <Link
              href="/events/winter-mix-match-soccer"
              className="text-[#ee3042] underline text-sm"
            >
              Back to registration
            </Link>
          </p>
        </div>

        {/* Rules */}
        <div id="rules" className="bg-white rounded-xl shadow-md p-8 space-y-6 scroll-mt-8">
          <h2 className="text-2xl font-bold text-[#ee3042]">Tournament Rules</h2>

          <div className="space-y-2">
            <h3 className="font-semibold text-gray-900">Who can play</h3>
            <p className="text-gray-700">
              This is a coed tournament for players aged 17 and older. All skill levels are welcome,
              from first timers to regular league players.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-gray-900">How teams work</h3>
            <p className="text-gray-700">
              Everyone registers individually. The organizers build mixed teams so the games stay
              balanced and you get to play with new people. You do not need to bring a team. There
              will be a maximum of 6 teams.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-gray-900">Game format</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <li>Each team plays with 7 outfield players plus a goalkeeper</li>
              <li>Teams can have up to 4 substitutes</li>
              <li>Games are 40 minutes long</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-gray-900">On the field</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <li>No slide tackles</li>
              <li>No offside</li>
              <li>
                Games are refereed by the players themselves. Call your own fouls honestly and settle
                disagreements calmly. If a dispute cannot be settled, an organizer makes the final call.
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-gray-900">Conduct</h3>
            <p className="text-gray-700">
              Play hard, play fair and respect your teammates, opponents, volunteers and the
              facility. The organizers may remove any player whose behaviour is unsafe, abusive or
              disruptive, and their decisions are final.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-gray-900">Registration and payment</h3>
            <p className="text-gray-700">
              The fee is $20 per player, paid by Interac e-Transfer to okgnapna@gmail.com. Please
              include your full name in the e-Transfer notes. Your spot is confirmed once your
              payment has been verified and a space is available.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-gray-900">Questions</h3>
            <p className="text-gray-700">
              Contact Indy Dhial at 250-863-6565 or okgnapna@gmail.com.
            </p>
          </div>
        </div>

        {/* Waiver */}
        <div id="waiver" className="bg-white rounded-xl shadow-md p-8 space-y-6 scroll-mt-8">
          <h2 className="text-2xl font-bold text-[#ee3042]">
            Participant Waiver and Risk Acknowledgement
          </h2>
          <p className="text-gray-700">
            Please read this carefully before registering. By ticking the waiver box on the
            registration form, you confirm that you have read, understood and agree to the following.
          </p>

          <div className="space-y-2">
            <h3 className="font-semibold text-gray-900">1. I understand the risks</h3>
            <p className="text-gray-700">
              Soccer is a physical, fast moving sport. Playing indoors on a hard surface, with
              other players and a moving ball, carries a risk of injury, including serious injury.
              I understand that these risks exist even when everyone follows the rules and uses
              reasonable care.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-gray-900">2. I am choosing to take part</h3>
            <p className="text-gray-700">
              My participation is voluntary. I confirm that I am physically able to play, that I have
              no medical condition that would make it unsafe for me to take part, and that I will stop
              playing if I feel unwell or injured.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-gray-900">3. I accept responsibility for my own safety</h3>
            <p className="text-gray-700">
              I accept the risks of taking part. To the fullest extent permitted by law, I release the
              OKGN Sports &amp; Cultural Society, its organizers, volunteers and sponsors, and the
              operators of the Rutland Indoor Soccer Dome, from claims for injury, loss or damage
              connected to my participation in this event, including claims arising from ordinary
              negligence.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-gray-900">4. Medical help</h3>
            <p className="text-gray-700">
              If I am hurt or become ill during the event, I agree that the organizers may arrange
              emergency medical help for me, and I accept responsibility for any resulting costs.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-gray-900">5. My belongings</h3>
            <p className="text-gray-700">
              I am responsible for my own belongings. The organizers and the facility are not
              responsible for anything lost, stolen or damaged.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-gray-900">6. Photos and video</h3>
            <p className="text-gray-700">
              Photos and video may be taken at the event. Use of images of me for promotion is only
              covered if I tick the optional photo consent box on the registration form.
            </p>
          </div>

          <p className="text-sm text-gray-500 pt-2">
            Last updated December 2026. Questions about this waiver? Email okgnapna@gmail.com before you register.
          </p>
        </div>

        <div className="text-center pb-8">
          <Link
            href="/events/winter-mix-match-soccer"
            className="inline-block bg-[#ee3042] hover:bg-[#d42a3a] text-white font-semibold px-6 py-3 rounded-md"
          >
            Back to registration
          </Link>
        </div>
      </div>
    </section>
  );
}
