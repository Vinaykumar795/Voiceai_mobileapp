import 'dart:convert';
import 'dart:io' show Platform;
import 'package:flutter/foundation.dart' show kIsWeb;
import 'package:http/http.dart' as http;

class ApiException implements Exception {
  final String message;
  final int? status;
  final String? code;
  final String? email;
  final String? demoCode;

  ApiException(
    this.message, {
    this.status,
    this.code,
    this.email,
    this.demoCode,
  });

  @override
  String toString() => message;
}

class ApiClient {
  static const String _envUrl = String.fromEnvironment('API_BASE_URL');

  static String get baseUrl {
    if (_envUrl.isNotEmpty) return _envUrl;
    if (!kIsWeb && Platform.isAndroid) return 'http://10.0.2.2:4000';
    return 'http://localhost:4000';
  }

  Future<Map<String, dynamic>> request(
    String path, {
    String method = 'GET',
    Map<String, dynamic>? body,
    String? token,
  }) async {
    final uri = Uri.parse('$baseUrl/api$path');
    final headers = <String, String>{};
    if (body != null) headers['Content-Type'] = 'application/json';
    if (token != null && token.isNotEmpty) headers['Authorization'] = 'Bearer $token';

    http.Response res;
    try {
      final encoded = body != null ? jsonEncode(body) : null;
      switch (method.toUpperCase()) {
        case 'POST':
          res = await http.post(uri, headers: headers, body: encoded);
          break;
        case 'PUT':
          res = await http.put(uri, headers: headers, body: encoded);
          break;
        case 'DELETE':
          res = await http.delete(uri, headers: headers, body: encoded);
          break;
        default:
          res = await http.get(uri, headers: headers);
      }
    } catch (_) {
      throw ApiException(
        'Cannot reach the server. Please check your connection and try again.',
        code: 'NETWORK',
      );
    }

    Map<String, dynamic> data = {};
    try {
      final decoded = jsonDecode(res.body);
      if (decoded is Map<String, dynamic>) data = decoded;
    } catch (_) {}

    if (res.statusCode < 200 || res.statusCode >= 300) {
      throw ApiException(
        (data['error'] as String?) ?? 'Something went wrong. Please try again.',
        status: res.statusCode,
        code: data['code'] as String?,
        email: data['email'] as String?,
        demoCode: data['demoCode'] as String?,
      );
    }
    return data;
  }
}
