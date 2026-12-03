from flask import Flask, render_template, request
from pypdf import PdfReader
import re

app = Flask(__name__)

# --------------------------------
# LANGUAGE TRANSLATIONS
# --------------------------------

translations = {
    "English": {
        "hemoglobin": "Hemoglobin is a protein in red blood cells that carries oxygen.",
        "glucose": "Glucose is the main type of sugar found in your blood.",
        "cholesterol": "Cholesterol is a fatty substance found in your blood.",
        "creatinine": "Creatinine is a waste product filtered by your kidneys.",
        "tsh": "TSH is a hormone that helps regulate thyroid activity."
    },

    "Kannada": {
        "hemoglobin": "ಹಿಮೋಗ್ಲೋಬಿನ್ ಕೆಂಪು ರಕ್ತ ಕಣಗಳಲ್ಲಿ ಆಮ್ಲಜನಕವನ್ನು ಸಾಗಿಸುವ ಪ್ರೋಟೀನ್ ಆಗಿದೆ.",
        "glucose": "ಗ್ಲೂಕೋಸ್ ರಕ್ತದಲ್ಲಿರುವ ಮುಖ್ಯ ಸಕ್ಕರೆಯಾಗಿದೆ.",
        "cholesterol": "ಕೊಲೆಸ್ಟ್ರಾಲ್ ರಕ್ತದಲ್ಲಿರುವ ಕೊಬ್ಬಿನಂತಹ ವಸ್ತುವಾಗಿದೆ.",
        "creatinine": "ಕ್ರಿಯಾಟಿನಿನ್ ಮೂತ್ರಪಿಂಡಗಳಿಂದ ಶೋಧಿಸಲ್ಪಡುವ ತ್ಯಾಜ್ಯ ವಸ್ತುವಾಗಿದೆ.",
        "tsh": "TSH ಥೈರಾಯ್ಡ್ ಚಟುವಟಿಕೆಯನ್ನು ನಿಯಂತ್ರಿಸಲು ಸಹಾಯ ಮಾಡುವ ಹಾರ್ಮೋನ್ ಆಗಿದೆ."
    },

    "Hindi": {
        "hemoglobin": "हीमोग्लोबिन लाल रक्त कोशिकाओं में ऑक्सीजन ले जाने वाला प्रोटीन है।",
        "glucose": "ग्लूकोज़ रक्त में पाई जाने वाली मुख्य शर्करा है।",
        "cholesterol": "कोलेस्ट्रॉल रक्त में पाया जाने वाला वसायुक्त पदार्थ है।",
        "creatinine": "क्रिएटिनिन एक अपशिष्ट पदार्थ है जिसे गुर्दे छानते हैं।",
        "tsh": "TSH थायरॉइड की गतिविधि को नियंत्रित करने में मदद करने वाला हार्मोन है।"
    },

    "Tamil": {
        "hemoglobin": "ஹீமோகுளோபின் என்பது சிவப்பு இரத்த அணுக்களில் ஆக்சிஜனை எடுத்துச் செல்லும் புரதமாகும்.",
        "glucose": "குளுக்கோஸ் என்பது இரத்தத்தில் காணப்படும் முக்கிய சர்க்கரையாகும்.",
        "cholesterol": "கொலஸ்ட்ரால் என்பது இரத்தத்தில் காணப்படும் கொழுப்புப் பொருளாகும்.",
        "creatinine": "கிரியாட்டினின் என்பது சிறுநீரகங்களால் வடிகட்டப்படும் கழிவுப் பொருளாகும்.",
        "tsh": "TSH என்பது தைராய்டு செயல்பாட்டை ஒழுங்குபடுத்த உதவும் ஹார்மோன் ஆகும்."
    },

    "Telugu": {
        "hemoglobin": "హీమోగ్లోబిన్ ఎర్ర రక్త కణాలలో ఆక్సిజన్‌ను తీసుకెళ్లే ప్రోటీన్.",
        "glucose": "గ్లూకోజ్ రక్తంలో ఉండే ప్రధాన చక్కెర.",
        "cholesterol": "కొలెస్ట్రాల్ రక్తంలో ఉండే కొవ్వు పదార్థం.",
        "creatinine": "క్రియాటినిన్ మూత్రపిండాలు వడపోసే వ్యర్థ పదార్థం.",
        "tsh": "TSH థైరాయిడ్ పనితీరును నియంత్రించడంలో సహాయపడే హార్మోన్."
    },

    "Malayalam": {
        "hemoglobin": "ഹീമോഗ്ലോബിൻ ചുവന്ന രക്താണുക്കളിൽ ഓക്സിജൻ കൊണ്ടുപോകുന്ന പ്രോട്ടീനാണ്.",
        "glucose": "ഗ്ലൂക്കോസ് രക്തത്തിൽ കാണപ്പെടുന്ന പ്രധാന പഞ്ചസാരയാണ്.",
        "cholesterol": "കൊളസ്ട്രോൾ രക്തത്തിൽ കാണപ്പെടുന്ന കൊഴുപ്പുള്ള പദാർത്ഥമാണ്.",
        "creatinine": "ക്രിയാറ്റിനിൻ വൃക്കകൾ അരിച്ചുമാറ്റുന്ന മാലിന്യ പദാർത്ഥമാണ്.",
        "tsh": "TSH തൈറോയ്ഡ് പ്രവർത്തനം നിയന്ത്രിക്കാൻ സഹായിക്കുന്ന ഹോർമോണാണ്."
    }
}


# --------------------------------
# REPORT SIMPLIFIER
# --------------------------------

def explain_report(report_text, language):

    language_data = translations.get(
        language,
        translations["English"]
    )

    explanations = []

    report_lower = report_text.lower()

    for test_name, explanation in language_data.items():

        if test_name in report_lower:
            explanations.append(
                test_name.upper() + ": " + explanation
            )

    if not explanations:
        return "No supported test information was found in the sample database."

    return "\n\n".join(explanations)


# --------------------------------
# REPORT INSIGHTS
# --------------------------------

def extract_insights(report_text):

    insights = []

    pattern = (
        r"([A-Za-z][A-Za-z ]+?)\s+"
        r"(\d+(?:\.\d+)?)\s*"
        r"([A-Za-z/%]+)?\s+"
        r"(\d+(?:\.\d+)?\s*[-–]\s*\d+(?:\.\d+)?)"
    )

    matches = re.findall(pattern, report_text)

    for match in matches:

        test_name = match[0].strip()
        value = float(match[1])
        unit = match[2] or ""
        reference_range = match[3]

        range_values = re.split(r"[-–]", reference_range)

        if len(range_values) != 2:
            continue

        try:
            lower_limit = float(range_values[0].strip())
            upper_limit = float(range_values[1].strip())
        except ValueError:
            continue

        if lower_limit <= value <= upper_limit:
            status = "Within printed reference range"
        else:
            status = "Outside printed reference range"

        insights.append({
            "test_name": test_name,
            "value": value,
            "unit": unit,
            "reference_range": reference_range,
            "status": status
        })

    return insights


# --------------------------------
# MEDICINE DATABASE
# --------------------------------

medicine_database = {

    "paracetamol": {
        "English": "Paracetamol is commonly used for pain and fever. Follow professional advice and the product label. Taking too much can cause serious harm to the liver.",
        "Kannada": "ಪ್ಯಾರಾಸಿಟಮಾಲ್ ಅನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ನೋವು ಮತ್ತು ಜ್ವರಕ್ಕೆ ಬಳಸಲಾಗುತ್ತದೆ. ವೈದ್ಯಕೀಯ ಸಲಹೆ ಮತ್ತು ಔಷಧಿಯ ಲೇಬಲ್ ಅನ್ನು ಅನುಸರಿಸಿ.",
        "Hindi": "पैरासिटामोल का उपयोग आमतौर पर दर्द और बुखार के लिए किया जाता है। चिकित्सकीय सलाह और दवा के लेबल का पालन करें।",
        "Tamil": "பாராசிட்டமால் பொதுவாக வலி மற்றும் காய்ச்சலுக்கு பயன்படுத்தப்படுகிறது. மருத்துவ ஆலோசனை மற்றும் மருந்து லேபிளைப் பின்பற்றவும்.",
        "Telugu": "పారాసిటమాల్ సాధారణంగా నొప్పి మరియు జ్వరం కోసం ఉపయోగిస్తారు. వైద్య సలహా మరియు మందు లేబుల్‌ను అనుసరించండి.",
        "Malayalam": "പാരസിറ്റമോൾ സാധാരണയായി വേദനയ്ക്കും പനിക്കും ഉപയോഗിക്കുന്നു. വൈദ്യോപദേശവും മരുന്നിന്റെ ലേബലും പാലിക്കുക."
    },

    "ibuprofen": {
        "English": "Ibuprofen is commonly used for pain, fever and inflammation. It may not be suitable for everyone. Ask a healthcare professional about precautions.",
        "Kannada": "ಐಬುಪ್ರೊಫೆನ್ ಅನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ನೋವು, ಜ್ವರ ಮತ್ತು ಉರಿಯೂತಕ್ಕೆ ಬಳಸಲಾಗುತ್ತದೆ. ಇದು ಎಲ್ಲರಿಗೂ ಸೂಕ್ತವಾಗಿರದೇ ಇರಬಹುದು.",
        "Hindi": "इबुप्रोफेन का उपयोग आमतौर पर दर्द, बुखार और सूजन के लिए किया जाता है। यह सभी के लिए उपयुक्त नहीं हो सकता।",
        "Tamil": "இபுபுரோஃபென் பொதுவாக வலி, காய்ச்சல் மற்றும் வீக்கத்திற்கு பயன்படுத்தப்படுகிறது. இது அனைவருக்கும் ஏற்றதாக இருக்காது.",
        "Telugu": "ఇబుప్రోఫెన్ సాధారణంగా నొప్పి, జ్వరం మరియు వాపు కోసం ఉపయోగిస్తారు. ఇది అందరికీ సరిపోకపోవచ్చు.",
        "Malayalam": "ഐബുപ്രോഫെൻ സാധാരണയായി വേദന, പനി, വീക്കം എന്നിവയ്ക്ക് ഉപയോഗിക്കുന്നു. ഇത് എല്ലാവർക്കും അനുയോജ്യമാകണമെന്നില്ല."
    }
}


# --------------------------------
# MEDICINE TRANSLATION HEADINGS
# --------------------------------

medicine_translations = {

    "English": {
        "heading": "Medicine Information",
        "not_found": "This medicine is not available in our sample database."
    },

    "Kannada": {
        "heading": "ಔಷಧಿ ಮಾಹಿತಿ",
        "not_found": "ಈ ಔಷಧಿ ನಮ್ಮ ಮಾದರಿ ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿ ಲಭ್ಯವಿಲ್ಲ."
    },

    "Hindi": {
        "heading": "दवा की जानकारी",
        "not_found": "यह दवा हमारे नमूना डेटाबेस में उपलब्ध नहीं है।"
    },

    "Tamil": {
        "heading": "மருந்து தகவல்",
        "not_found": "இந்த மருந்து எங்கள் மாதிரி தரவுத்தளத்தில் இல்லை."
    },

    "Telugu": {
        "heading": "మందుల సమాచారం",
        "not_found": "ఈ మందు మా నమూనా డేటాబేస్‌లో అందుబాటులో లేదు."
    },

    "Malayalam": {
        "heading": "മരുന്ന് വിവരം",
        "not_found": "ഈ മരുന്ന് ഞങ്ങളുടെ മാതൃകാ ഡാറ്റാബേസിൽ ലഭ്യമല്ല."
    }
}


# --------------------------------
# HOME PAGE
# --------------------------------

@app.route("/")
def home():

    return render_template("index.html")


# --------------------------------
# PDF UPLOAD
# --------------------------------

@app.route("/upload", methods=["POST"])
def upload():

    uploaded_file = request.files.get("report_file")

    if not uploaded_file or uploaded_file.filename == "":
        return render_template(
            "index.html",
            upload_message="Please select a PDF file."
        )

    if not uploaded_file.filename.lower().endswith(".pdf"):
        return render_template(
            "index.html",
            upload_message="Please upload a PDF file."
        )

    try:

        pdf_reader = PdfReader(uploaded_file)

        report_text = ""

        for page in pdf_reader.pages:
            report_text += page.extract_text() or ""

        if not report_text.strip():

            upload_message = (
                "No selectable text was found. "
                "Scanned PDF OCR support will be added later."
            )

            return render_template(
                "index.html",
                upload_message=upload_message
            )

        return render_template(
            "index.html",
            report_text=report_text,
            upload_message="PDF text extracted successfully."
        )

    except Exception:

        return render_template(
            "index.html",
            upload_message="Unable to read this PDF file."
        )


# --------------------------------
# SIMPLIFY REPORT
# --------------------------------

@app.route("/simplify", methods=["POST"])
def simplify():

    report_text = request.form.get("report_text", "")
    language = request.form.get("language", "English")

    if not report_text.strip():

        return render_template(
            "index.html",
            result="Please enter your medical report text."
        )

    explanation = explain_report(report_text, language)

    insights = extract_insights(report_text)

    return render_template(
        "index.html",
        result=explanation,
        insights=insights,
        report_text=report_text
    )


# --------------------------------
# MEDICINE INFORMATION
# --------------------------------

@app.route("/medicine", methods=["POST"])
def medicine():

    medicine_name = request.form.get(
        "medicine_name", ""
    ).strip().lower()

    medicine_language = request.form.get(
        "medicine_language", "English"
    )

    language_data = medicine_translations.get(
        medicine_language,
        medicine_translations["English"]
    )

    if medicine_name in medicine_database:

        medicine_info = medicine_database[medicine_name].get(
            medicine_language,
            medicine_database[medicine_name]["English"]
        )

    else:

        medicine_info = language_data["not_found"]

    return render_template(
        "index.html",
        medicine_result=medicine_info,
        medicine_heading=language_data["heading"]
    )


# --------------------------------
# RUN WEBSITE
# --------------------------------

if __name__ == "__main__":
    app.run(debug=True)