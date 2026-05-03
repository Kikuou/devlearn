import os
import json
from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

DATA_DIR = os.path.join(os.path.dirname(__file__), 'data')


def load_json(filename):
    path = os.path.join(DATA_DIR, filename)
    with open(path, encoding='utf-8') as f:
        return json.load(f)


@app.route('/')
def index():
    lessons = load_json('lessons.json')
    return render_template('index.html', lessons=lessons)


@app.route('/lesson/<int:lesson_id>')
def lesson(lesson_id):
    lessons = load_json('lessons.json')
    terms = load_json('terms.json')
    prompts = load_json('prompts.json')
    errors = load_json('errors.json')

    current = next((l for l in lessons if l['id'] == lesson_id), None)
    if current is None:
        return render_template('404.html'), 404

    prev_lesson = next((l for l in lessons if l['id'] == lesson_id - 1), None)
    next_lesson = next((l for l in lessons if l['id'] == lesson_id + 1), None)

    lesson_terms = {k: v for k, v in terms.items() if k in current.get('terms', [])}
    lesson_prompt = next((p for p in prompts if p['id'] == current.get('claude_prompt_id')), None)
    lesson_errors = [e for e in errors if e['id'] in current.get('error_ids', [])]

    return render_template(
        'lesson.html',
        lesson=current,
        terms=lesson_terms,
        prompt=lesson_prompt,
        errors=lesson_errors,
        prev_lesson=prev_lesson,
        next_lesson=next_lesson,
        total=len(lessons)
    )


@app.route('/terms')
def terms_list():
    terms = load_json('terms.json')
    category = request.args.get('category', '')
    categories = sorted(set(v['category'] for v in terms.values()))
    if category:
        filtered = {k: v for k, v in terms.items() if v['category'] == category}
    else:
        filtered = terms
    return render_template('terms.html', terms=filtered, categories=categories, selected_category=category)


@app.route('/terms/<term_id>')
def term_detail(term_id):
    terms = load_json('terms.json')
    term = terms.get(term_id)
    if not term:
        return render_template('404.html'), 404
    related = {k: terms[k] for k in term.get('related_terms', []) if k in terms}
    return render_template('term_detail.html', term=term, related=related)


@app.route('/prompts')
def prompts_list():
    prompts = load_json('prompts.json')
    lessons = load_json('lessons.json')
    lesson_map = {l['id']: l['title'] for l in lessons}
    return render_template('prompts.html', prompts=prompts, lesson_map=lesson_map)


@app.route('/prompts/<prompt_id>')
def prompt_detail(prompt_id):
    prompts = load_json('prompts.json')
    prompt = next((p for p in prompts if p['id'] == prompt_id), None)
    if not prompt:
        return render_template('404.html'), 404
    return render_template('prompt_detail.html', prompt=prompt)


@app.route('/errors')
def errors_list():
    errors = load_json('errors.json')
    return render_template('errors.html', errors=errors)


@app.route('/errors/<error_id>')
def error_detail(error_id):
    errors = load_json('errors.json')
    terms = load_json('terms.json')
    error = next((e for e in errors if e['id'] == error_id), None)
    if not error:
        return render_template('404.html'), 404
    related_terms = {k: terms[k] for k in error.get('related_terms', []) if k in terms}
    return render_template('error_detail.html', error=error, related_terms=related_terms)


@app.route('/api/terms/<term_id>')
def api_term(term_id):
    terms = load_json('terms.json')
    term = terms.get(term_id)
    if not term:
        return jsonify({'error': 'not found'}), 404
    return jsonify(term)


@app.errorhandler(404)
def not_found(e):
    return render_template('404.html'), 404


if __name__ == '__main__':
    import os
    debug = os.environ.get('FLASK_ENV') != 'production'
    app.run(debug=debug, host='0.0.0.0', port=5001)
