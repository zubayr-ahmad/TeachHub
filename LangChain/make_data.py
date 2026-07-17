"""Generates the small, self-contained knowledge base used by notebooks 07-09 and 11.

Run once with a Python that has `reportlab` installed:

    python make_data.py

It writes into ./data:
  - lumina_handbook.md   (main product/company reference, markdown)
  - lumina_faq.md        (frequently asked questions)
  - lumina_specs.pdf     (a short spec sheet, to demo PDF loading)

The content describes a FICTIONAL company ("Lumina Robotics") on purpose: the model
cannot already know these facts, so retrieval demonstrably changes the answers.
"""
import os

DATA = os.path.join(os.path.dirname(__file__), "data")
os.makedirs(DATA, exist_ok=True)

HANDBOOK = """# Lumina Robotics — Product & Company Handbook

## About Lumina Robotics

Lumina Robotics was founded in 2019 by Dr. Ayesha Khan. The company is headquartered in
Austin, Texas, and builds friendly home-assistant robots. Its mission is to make helpful
robotics affordable for ordinary households.

## The Pixel home robot

Pixel is Lumina's flagship product: a compact home-assistant robot that helps with
reminders, home monitoring, and simple voice tasks. Pixel navigates a single floor of a
home using LiDAR and a depth camera, and it is designed to be safe around children and
pets.

There are two models:

- **Pixel One** — the standard model, priced at 499 US dollars. It understands English
  and Spanish.
- **Pixel Pro** — the premium model, priced at 899 US dollars. It adds a 4K camera, an
  extended 12-hour active battery, and voice understanding in 12 languages.

## Technical specifications (shared)

- Weight: 2.3 kilograms
- Maximum movement speed: 1.2 meters per second
- Connectivity: Wi-Fi 6 and Bluetooth 5.2
- Sensors: LiDAR, a depth camera, and six far-field microphones
- Charging: returns to a USB-C dock and reaches a full charge in about 3 hours

### Battery life

Pixel One provides about 8 hours of active use and up to 30 days of standby on a single
charge. Pixel Pro extends active use to about 12 hours.

## Software and updates

Pixel receives free over-the-air software updates every month. Updates install
automatically overnight while Pixel is docked. The current major software version is
Pixel OS 4.

## Privacy

By default, all voice and sensor data is processed and stored locally on the device.
Cloud sync is optional and turned off unless the owner enables it. Lumina never sells
customer data.

## Warranty and returns

Every Pixel includes a 24-month limited warranty that covers manufacturing defects.
Customers may return a Pixel within 30 days of delivery for a full refund, provided the
device is returned in its original packaging.

## Subscriptions

Pixel works fully without any subscription. An optional service, **Lumina Cloud**, costs
4.99 US dollars per month and adds encrypted cloud backup of reminders and remote access
to Pixel's camera while away from home.

## Customer support

Support is available by email at support@luminarobotics.example. The support team
operates Monday through Friday, from 9 a.m. to 6 p.m. Central Standard Time. Typical email
response time is one business day.
"""

FAQ = """# Lumina Pixel — Frequently Asked Questions

**How do I reset Pixel?**
Press and hold the power button on the top of the device for 10 seconds until the light
ring pulses white. This performs a soft reset without erasing your settings.

**Can Pixel climb stairs?**
No. Pixel is designed for single-floor operation and will detect and stop at the edge of a
staircase. For multi-floor homes, many owners buy one Pixel per floor.

**Is a subscription required?**
No. All core features work offline and without payment. The optional Lumina Cloud plan
(4.99 US dollars per month) only adds cloud backup and remote camera access.

**What languages does Pixel understand?**
Pixel One understands English and Spanish. Pixel Pro understands 12 languages, including
English, Spanish, French, German, Urdu, Hindi, Arabic, Mandarin, Japanese, Portuguese,
Italian, and Korean.

**How long does the battery last?**
Pixel One lasts about 8 hours of active use; Pixel Pro lasts about 12 hours. Both reach a
full charge in roughly 3 hours on the dock.

**How do I contact support?**
Email support@luminarobotics.example. The team replies within one business day, Monday to
Friday, 9 a.m. to 6 p.m. Central Standard Time.
"""


def write_text_files():
    with open(os.path.join(DATA, "lumina_handbook.md"), "w", encoding="utf-8") as f:
        f.write(HANDBOOK)
    with open(os.path.join(DATA, "lumina_faq.md"), "w", encoding="utf-8") as f:
        f.write(FAQ)


def write_pdf():
    from reportlab.lib.pagesizes import LETTER
    from reportlab.lib.styles import getSampleStyleSheet
    from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer

    styles = getSampleStyleSheet()
    doc = SimpleDocTemplate(os.path.join(DATA, "lumina_specs.pdf"), pagesize=LETTER)
    story = []
    lines = [
        ("Lumina Pixel — Spec Sheet", "Title"),
        ("Models", "Heading2"),
        ("Pixel One: 499 USD. Pixel Pro: 899 USD.", "BodyText"),
        ("Battery", "Heading2"),
        ("Pixel One: ~8 hours active, 30 days standby. Pixel Pro: ~12 hours active.", "BodyText"),
        ("Physical", "Heading2"),
        ("Weight 2.3 kg. Max speed 1.2 m/s. Full charge in ~3 hours via USB-C dock.", "BodyText"),
        ("Connectivity", "Heading2"),
        ("Wi-Fi 6 and Bluetooth 5.2. Sensors: LiDAR, depth camera, six microphones.", "BodyText"),
        ("Warranty", "Heading2"),
        ("24-month limited warranty. 30-day returns in original packaging.", "BodyText"),
    ]
    for text, style in lines:
        story.append(Paragraph(text, styles[style]))
        story.append(Spacer(1, 8))
    doc.build(story)


if __name__ == "__main__":
    write_text_files()
    write_pdf()
    print("Wrote knowledge base to", DATA)
    for name in sorted(os.listdir(DATA)):
        print("  -", name)
