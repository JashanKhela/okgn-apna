"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Image from "next/image";
import { motion } from "framer-motion";

export default function WinterMixMatchSoccerPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [agreedRules, setAgreedRules] = useState(false);
  const [agreedWaiver, setAgreedWaiver] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<"sent" | "will_send">("will_send");
  const formRef = useRef<HTMLFormElement | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!agreedRules || !agreedWaiver) {
      alert("Please agree to the tournament rules and waiver before submitting.");
      return;
    }

    setIsLoading(true);
    setSubmitted(false);

    const formData = new FormData(e.currentTarget);

    // Matches the column headers on the "registrations" tab of the
    // OKGN Apna Event Registrations sheet. Extra details go in notes.
    const senderName = String(formData.get("payment_sender_name") || "").trim();
    const notes = [
      `Age: ${formData.get("age")}`,
      `Skill level: ${formData.get("skill_level")}`,
      `Payment: ${paymentStatus === "sent" ? "E-Transfer sent" : "Will send shortly"}`,
      senderName ? `E-Transfer sender: ${senderName}` : null,
      `Photo consent: ${formData.get("photo_consent") === "on" ? "Yes" : "No"}`,
      `Future updates: ${formData.get("future_updates") === "on" ? "Yes" : "No"}`,
      "Rules and waiver agreed",
    ]
      .filter(Boolean)
      .join("; ");

    const data = {
      event_slug: "winter-mix-match-soccer",
      event_title: "OKGN Winter Mix & Match Soccer Tournament",
      submitted_at: new Date().toISOString(),
      full_name: formData.get("full_name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      team_name: "Unassigned",
      sport: "Soccer",
      num_players: 1,
      division: "Mix & Match",
      notes,
    };

    try {
      const response = await fetch(
        process.env.NEXT_PUBLIC_SHEETDB_URL!,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ data }),
        }
      );

      if (response.ok) {
        formRef.current?.reset();
        setAgreedRules(false);
        setAgreedWaiver(false);
        setPaymentStatus("will_send");
        setSubmitted(true);
      } else {
        throw new Error("Submission failed");
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("Something went wrong. Please try again or email okgnapna@gmail.com.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="w-full bg-[#f5f5f5] py-16 px-4">
      <div className="max-w-6xl mx-auto space-y-20">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#ee3042]">
            OKGN Winter Mix &amp; Match Soccer Tournament
          </h1>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            A fun, friendly day of indoor soccer hosted by the OKGN Sports &amp; Cultural Society. Register individually and we will put together balanced teams for a great day of sport and community.
          </p>
        </motion.div>

        {/* Flyer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <div className="relative w-full max-w-[460px] rounded-xl overflow-hidden shadow-lg">
            <Image
              src="/WinterMixMatch.jpg"
              alt="OKGN Winter Mix and Match Soccer Tournament Flyer"
              width={460}
              height={650}
              className="object-contain w-full"
              priority
            />
          </div>
        </motion.div>

        {/* Event Details */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white rounded-xl shadow-md p-8 max-w-3xl mx-auto"
        >
          <h2 className="text-xl font-bold text-[#ee3042] mb-5">Event Details</h2>
          <ul className="space-y-3 text-gray-800">
            <li><strong>Date:</strong> Sunday, December 20, 2026</li>
            <li><strong>Time:</strong> 12:00 PM to 8:00 PM</li>
            <li><strong>Location:</strong> Rutland Indoor Soccer Dome, Kelowna</li>
            <li><strong>Cost:</strong> $20 per player (e-Transfer to okgnapna@gmail.com)</li>
            <li><strong>Ages:</strong> 17 and up</li>
            <li><strong>Format:</strong> Coed, all skill levels welcome</li>
          </ul>
        </motion.div>

        {/* Tournament Format */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white rounded-xl shadow-md p-8 max-w-3xl mx-auto"
        >
          <h2 className="text-xl font-bold text-[#ee3042] mb-5">Tournament Format</h2>
          <ul className="space-y-2 text-gray-800 list-disc list-inside">
            <li>Register individually and the organizers will mix the teams to keep things balanced and fun</li>
            <li>7 outfield players plus a goalkeeper per side</li>
            <li>Up to 4 substitutes per team</li>
            <li>40 minute games</li>
            <li>Maximum 6 teams</li>
            <li>Self-refereed</li>
            <li>No slide tackles</li>
            <li>No offside</li>
          </ul>
        </motion.div>

        {/* Payment Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-[#ee3042] rounded-xl shadow-md p-8 max-w-3xl mx-auto text-white"
        >
          <h2 className="text-xl font-bold mb-4">Registration and Payment</h2>
          <p className="mb-2">Send your $20 registration fee by e-Transfer to:</p>
          <p className="text-2xl font-bold mb-3">okgnapna@gmail.com</p>
          <p className="text-sm opacity-90">Include your full name in the e-Transfer notes. Your spot is confirmed once payment is received and availability is confirmed.</p>
        </motion.div>

        {/* Registration Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white p-8 md:p-12 rounded-xl shadow-lg max-w-4xl mx-auto space-y-8"
        >
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-[#ee3042]">Sign Up to Play</h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Fill out the form below to register. Make sure to send your e-Transfer before or right after submitting. Your spot is only confirmed once payment is received.
            </p>
          </div>

          {submitted && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
              <p className="text-green-700 font-semibold text-lg">You are registered!</p>
              <p className="text-green-600 text-sm mt-1">We will be in touch. See you on the field December 20.</p>
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit} ref={formRef}>

            {/* Section 1: Personal Info */}
            <div>
              <h3 className="text-base font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-100">1. Personal Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <Label htmlFor="full_name">Full Name</Label>
                  <Input id="full_name" name="full_name" placeholder="Your full name" required />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" name="email" type="email" placeholder="you@email.com" required />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" name="phone" type="tel" placeholder="250-555-1234" required />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="age">Age</Label>
                  <Input id="age" name="age" type="number" placeholder="Must be 17 or older" min={17} required />
                </div>
              </div>
            </div>

            {/* Section 2: Skill Level */}
            <div>
              <h3 className="text-base font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-100">2. Playing Level</h3>
              <div className="space-y-1">
                <Label htmlFor="skill_level">Skill Level</Label>
                <select
                  id="skill_level"
                  name="skill_level"
                  required
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#ee3042]"
                >
                  <option value="">Select your level</option>
                  <option value="Beginner">Beginner, just getting into soccer</option>
                  <option value="Recreational">Recreational, play for fun regularly</option>
                  <option value="Intermediate">Intermediate, competitive league experience</option>
                  <option value="Advanced">Advanced, high level competitive background</option>
                </select>
              </div>
            </div>

            {/* Section 3: Agreements */}
            <div>
              <h3 className="text-base font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-100">3. Agreements</h3>
              <div className="space-y-3">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    className="mt-1 accent-[#ee3042]"
                    checked={agreedRules}
                    onChange={(e) => setAgreedRules(e.target.checked)}
                  />
                  <span className="text-sm text-gray-700">
                    I have read the{" "}
                    <a
                      href="/events/winter-mix-match-soccer/rules-and-waiver#rules"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#ee3042] underline"
                    >
                      tournament rules
                    </a>{" "}
                    and agree to play respectfully and follow the decisions of the organizers.
                  </span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    className="mt-1 accent-[#ee3042]"
                    checked={agreedWaiver}
                    onChange={(e) => setAgreedWaiver(e.target.checked)}
                  />
                  <span className="text-sm text-gray-700">
                    I have reviewed and agree to the{" "}
                    <a
                      href="/events/winter-mix-match-soccer/rules-and-waiver#waiver"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#ee3042] underline"
                    >
                      participant waiver and risk acknowledgement
                    </a>
                    . I understand that participation in physical activity carries inherent risks.
                  </span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" name="photo_consent" className="mt-1 accent-[#ee3042]" />
                  <span className="text-sm text-gray-700">
                    I consent to OKGN using photos or videos of me for event promotion. (Optional)
                  </span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" name="future_updates" className="mt-1 accent-[#ee3042]" />
                  <span className="text-sm text-gray-700">
                    I would like to receive information about future OKGN tournaments and events. (Optional)
                  </span>
                </label>
              </div>
            </div>

            {/* Section 4: Payment */}
            <div>
              <h3 className="text-base font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-100">4. Registration and Payment</h3>
              <div className="bg-gray-50 rounded-lg p-4 mb-4 space-y-1">
                <p className="text-sm text-gray-600">Total registration fee</p>
                <p className="text-2xl font-bold text-gray-900">$20.00 CAD</p>
                <p className="text-sm text-gray-600 mt-2">
                  Send Interac e-Transfer to <span className="font-semibold text-[#ee3042]">okgnapna@gmail.com</span>
                </p>
                <p className="text-xs text-gray-500">Include your full name in the e-Transfer notes</p>
              </div>

              <div className="space-y-2 mb-4">
                <Label htmlFor="payment_sender_name">Payment Sender Name (if different from above)</Label>
                <Input id="payment_sender_name" name="payment_sender_name" placeholder="Name shown on the e-Transfer" />
              </div>

              <div className="space-y-2">
                <Label>Have you sent the e-Transfer?</Label>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="payment_radio"
                      className="accent-[#ee3042]"
                      checked={paymentStatus === "sent"}
                      onChange={() => setPaymentStatus("sent")}
                    />
                    <span className="text-sm text-gray-700">Yes, payment sent</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="payment_radio"
                      className="accent-[#ee3042]"
                      checked={paymentStatus === "will_send"}
                      onChange={() => setPaymentStatus("will_send")}
                    />
                    <span className="text-sm text-gray-700">Not yet, I will send it shortly</span>
                  </label>
                </div>
                <p className="text-xs text-gray-500">Your spot is confirmed only once your payment has been verified and a space is available.</p>
              </div>
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                disabled={isLoading || !agreedRules || !agreedWaiver}
                className="w-full bg-[#ee3042] hover:bg-[#d42a3a] text-white font-semibold text-base py-3 disabled:opacity-50"
              >
                {isLoading ? "Submitting..." : "Submit Registration"}
              </Button>
              {(!agreedRules || !agreedWaiver) && (
                <p className="text-xs text-center text-gray-400 mt-2">You must agree to the rules and waiver to submit.</p>
              )}
            </div>
          </form>
        </motion.div>

        {/* Contact */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center text-gray-600 text-sm space-y-1 pb-8"
        >
          <p className="font-medium">Questions? Contact Indy Dhial</p>
          <p>250-863-6565 · okgnapna@gmail.com</p>
        </motion.div>

      </div>
    </section>
  );
}
